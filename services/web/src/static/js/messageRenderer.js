export class MessageRenderer {
  constructor() {
    this.marked = window.marked;
    this.setupMarked();
  }

  setupMarked() {
    this.marked.setOptions({
      headerIds: false,
      mangle: false,
      breaks: true,
      gfm: true,
      sanitize: false,
      highlight: function (code, lang) {
        if (lang && Prism.languages[lang]) {
          try {
            return Prism.highlight(code, Prism.languages[lang], lang);
          } catch (e) {
            console.error(e);
            return code;
          }
        }
        return code;
      },
    });
  }

  // Render markdown to HTML and sanitize it. Model output and message
  // content are untrusted, so never assign unsanitized marked output to
  // innerHTML.
  renderMarkdown(content, inline = false) {
    const html = inline ? this.marked.parseInline(content ?? "") : this.marked.parse(content ?? "");
    return window.DOMPurify.sanitize(html);
  }

  createMessageElement(content, type = "assistant", assistantIsBusy = false, includeHeader = false) {
    const messageContainer = document.createElement("div");
    messageContainer.className = `msg-row flex ${type === "user" ? "justify-end" : "justify-start"} mb-5`;

    const messageDiv = document.createElement("div");
    messageDiv.className = "message px-4 py-3 sm:px-5 sm:py-3.5 max-w-[92%] sm:max-w-[85%] min-w-0";

    const typeClasses = {
      user: "user-message",
      assistant: "assistant-message",
      error: "error-message",
      system: "system-message",
    };
    messageDiv.classList.add(...(typeClasses[type]?.split(" ") || ["assistant-message"]));

    const header = document.createElement("div");
    header.className = "message-header mb-1.5";
    header.textContent =
      {
        user: "You",
        assistant: "Talkative",
        system: "System",
        error: "Error",
      }[type] || "Message";

    const contentDiv = document.createElement("div");

    if (assistantIsBusy) {
      contentDiv.className = "message dots-animation ml-1 flex items-center space-x-2";
      const thinkingText = document.createElement("span");
      thinkingText.textContent = "Talkative is thinking";
      contentDiv.appendChild(thinkingText);

      const dotsContainer = document.createElement("span");
      dotsContainer.className = "";
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement("span");
        dot.textContent = ".";
        dot.className = "dot";
        dotsContainer.appendChild(dot);
      }
      contentDiv.appendChild(dotsContainer);
    } else {
      contentDiv.innerHTML = this.renderMarkdown(content, type !== "system");
      contentDiv.className = "prose prose-sm max-w-none break-words";
    }

    if (includeHeader) messageDiv.appendChild(header);

    messageDiv.appendChild(contentDiv);
    messageContainer.appendChild(messageDiv);

    return { container: messageContainer, message: contentDiv };
  }

  handleCodeHighlighting(outputDiv) {
    outputDiv.querySelectorAll("code").forEach((block) => {
      const lineCount = block.textContent.split("\n").length;
      if (lineCount > 1) {
        // Only use grammars bundled in vendor/prism.js. Unknown or partially
        // streamed names (e.g. "ht" on the way to "http") would make the Prism
        // autoloader request files that don't exist (the UI works offline).
        const langClass = Array.from(block.classList).find((cls) => cls.startsWith("language-"));
        const lang = langClass ? langClass.slice("language-".length) : null;
        if (!lang || !Prism.languages[lang]) {
          if (langClass) block.classList.remove(langClass);
          block.classList.add("language-plaintext");
        }
        Prism.highlightElement(block);
      }
    });
  }
}
