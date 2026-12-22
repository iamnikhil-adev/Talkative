import { MessageRenderer } from "./messageRenderer.js";
import { ChatCommandHandler } from "./chatCommandHandler.js";
import { URLParamsHandler } from "./urlParamsHandler.js";
import { UIManager } from "./uiManager.js";
import { ChatService } from "./chatService.js";
import InputHistoryManager from "./inputHistoryManager.js";
import { TTSManager } from "./ttsManager.js";

document.addEventListener("DOMContentLoaded", () => {
  const elements = {
    messageInput: document.getElementById("message-input"),
    welcomeMessage: document.getElementById("welcome-message"),
    welcomeText: document.getElementById("welcome-text"),
    chatMessages: document.getElementById("chat-messages"),
    busyIndicator: document.getElementById("busy-indicator"),
    sendButton: document.getElementById("send-button"),
    themeButton: document.getElementById("theme-button"),
  };

  const historyManager = new InputHistoryManager({
    maxSize: 50,
    excludePatterns: [],
  });

  const messageRenderer = new MessageRenderer();
  const chatService = new ChatService();
  const uiManager = new UIManager(elements);
  const ttsManager = new TTSManager({});

  const handleTTSToggle = (enabled) => {
    if (enabled) {
      ttsManager.init().catch((error) => {
        console.error("Failed to initialize TTS:", error);
      });
    } else {
      ttsManager.destroy();
    }
  };

  let urlParamsHandler;
  const chatCommandHandler = new ChatCommandHandler(
    (model) => chatService.setModel(model),
    (index) => chatService.setIndex(index),
    (enable) => chatService.setStreamMode(enable),
    () => {
      chatService.clearMessages();
      elements.chatMessages.innerHTML = "";
      document.getElementById("top-bar")?.classList.remove("is-scrolled");
      uiManager.showWelcome();
    },
    () => uiManager.toggleTheme(),
    () => uiManager.toggleWideMode(),
    null,
    handleTTSToggle,
  );

  urlParamsHandler = new URLParamsHandler(chatCommandHandler);
  chatCommandHandler.urlParamsHandler = urlParamsHandler;

  if (localStorage.wideMode === "true" || urlParamsHandler.getParam("wide") === "1") {
    document.documentElement.classList.add("wide-mode");
    const mainContainer = document.getElementById("main");
    mainContainer.classList.remove("max-w-3xl");
    mainContainer.classList.add("max-w-full");
  }

  urlParamsHandler.handleURLParams();

  elements.messageInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const previousMessage = historyManager.navigateBack(elements.messageInput.value);
      if (previousMessage !== null) {
        uiManager.updateMessageInput(previousMessage);
        setTimeout(() => {
          elements.messageInput.selectionStart = elements.messageInput.selectionEnd = elements.messageInput.value.length;
        }, 0);
      }
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextMessage = historyManager.navigateForward();
      if (nextMessage !== null) {
        uiManager.updateMessageInput(nextMessage);
        setTimeout(() => {
          elements.messageInput.selectionStart = elements.messageInput.selectionEnd = elements.messageInput.value.length;
        }, 0);
      }
    }
  });

  uiManager.updateGreeting();

  // message send handling
  async function sendMessage() {
    const message = elements.messageInput.value.trim();
    if (!message) return;

    // /clear brings the hero back itself, so don't dismiss it for that command
    if (message !== "/clear") uiManager.hideWelcome();
    historyManager.addToHistory(message);

    const commandResult = chatCommandHandler.handleCommand(message);
    if (commandResult) {
      if (commandResult.content) {
        elements.chatMessages.appendChild(messageRenderer.createMessageElement(commandResult.content, commandResult.type).container);
      }
      uiManager.updateMessageInput("");
      uiManager.scrollToBottomDesired(true, true);
      return;
    }

    const userMessage = messageRenderer.createMessageElement(message, "user");
    elements.chatMessages.appendChild(userMessage.container);
    uiManager.updateMessageInput("");
    uiManager.scrollToBottomDesired(true, true);

    uiManager.setBusy(true);
    chatService.addMessage("user", message);

    let messageItem = null;
    let outputDiv = null;
    let responseContent = "";

    try {
      messageItem = messageRenderer.createMessageElement("", "assistant", true);
      elements.chatMessages.appendChild(messageItem.container);
      outputDiv = messageItem.message;
      uiManager.scrollToBottomDesired();

      await chatService.sendMessage(
        (chunk) => {
          if (outputDiv.classList.contains("dots-animation")) {
            const newContentDiv = document.createElement("div");
            newContentDiv.className = "prose prose-sm max-w-none break-words";
            outputDiv.parentNode.replaceChild(newContentDiv, outputDiv);
            outputDiv = newContentDiv;
          }

          responseContent += chunk;
          outputDiv.innerHTML = messageRenderer.renderMarkdown(responseContent);
          messageRenderer.handleCodeHighlighting(outputDiv);
          uiManager.scrollToBottomDesired();
        },
        (error) => {
          if (error !== "AbortError") {
            elements.chatMessages.appendChild(messageRenderer.createMessageElement(`${error}`, "error").container);
            uiManager.scrollToBottomDesired();
          }
        },
      );

      if (responseContent) {
        chatService.addMessage("assistant", responseContent);
      }
    } finally {
      uiManager.setBusy(false);
      uiManager.scrollToBottomDesired();
      elements.messageInput.focus();
    }
  }

  // event listeners
  elements.messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (uiManager.isInProcessingState()) {
        chatService.abortCurrentRequest();
        uiManager.setBusy(false);
      } else {
        sendMessage();
      }
    }
  });

  elements.sendButton.addEventListener("click", () => {
    if (uiManager.isInProcessingState()) {
      chatService.abortCurrentRequest();
      uiManager.setBusy(false);
    } else {
      sendMessage();
    }
  });

  elements.sendButton.addEventListener("click", sendMessage);

  elements.messageInput.addEventListener("input", () => uiManager.scrollToBottomDesired());
  elements.messageInput.addEventListener("focus", () => uiManager.scrollToBottomDesired());
  elements.messageInput.addEventListener("blur", () => uiManager.scrollToBottomDesired());
  elements.messageInput.addEventListener("touchstart", () => uiManager.scrollToBottomDesired());
  elements.messageInput.addEventListener("click", () => uiManager.scrollToBottomDesired());

  elements.themeButton.addEventListener("click", () => uiManager.toggleTheme(elements.themeButton));

  // suggestion chips in the hero send their prompt straight away
  document.querySelectorAll(".chip[data-prompt]").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (uiManager.isInProcessingState()) return;
      uiManager.updateMessageInput(chip.dataset.prompt);
      sendMessage();
    });
  });

  // theme handling: dark is the default unless the user picked light
  document.documentElement.classList.toggle("dark", localStorage.theme !== "light");
  UIManager.syncThemeIcon();
});
