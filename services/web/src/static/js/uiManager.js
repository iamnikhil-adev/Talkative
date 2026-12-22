export class UIManager {
  constructor(elements) {
    this.elements = elements;
    this.setupTextarea();
    this.isProcessing = false;
    this.userIsInspecting = false;
    this.setupScrollHandler();
  }

  setupTextarea() {
    this.elements.messageInput.focus();
    this.elements.messageInput.oninput = () => this.adjustTextareaHeight();
  }

  setupScrollHandler() {
    const container = this.elements.chatMessages;
    let lastScrollTop = container.scrollTop;

    const topBar = document.getElementById("top-bar");

    container.addEventListener("scroll", () => {
      // the top bar turns to glass once content slides beneath it
      topBar?.classList.toggle("is-scrolled", container.scrollTop > 8);

      const isScrollingUp = container.scrollTop < lastScrollTop;
      const isNotAtBottom = container.scrollTop + container.clientHeight < container.scrollHeight - 10;

      if (isScrollingUp || isNotAtBottom) {
        this.userIsInspecting = true;
        return;
      }

      this.userIsInspecting = false;

      lastScrollTop = container.scrollTop;
    });
  }

  adjustTextareaHeight() {
    const input = this.elements.messageInput;
    input.style.height = "auto";
    input.style.height = input.scrollHeight + "px";
  }

  scrollToBottomDesired(immediate = true, force = false) {
    if (this.userIsInspecting && !force) return;

    const container = this.elements.chatMessages;
    if (!container) return;

    const scroll = () => {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: immediate ? "auto" : "smooth",
      });
    };

    scroll();
  }

  setBusy(busy) {
    this.isProcessing = busy;
    this.elements.busyIndicator.classList.toggle("off", !busy);
    this.elements.messageInput.disabled = busy;

    // reset user scroll state
    if (busy) {
      this.userIsInspecting = false;
    }

    const button = this.elements.sendButton;
    const sendIcon = document.getElementById("send-icon");
    const abortIcon = document.getElementById("abort-icon");

    if (busy) {
      // abort state
      button.dataset.state = "abort";
      sendIcon.classList.add("hidden");
      abortIcon.classList.remove("hidden");
    } else {
      // send state
      button.dataset.state = "send";
      sendIcon.classList.remove("hidden");
      abortIcon.classList.add("hidden");
    }
  }

  updateMessageInput(newValue) {
    this.elements.messageInput.value = newValue;
    const event = new Event("input", { bubbles: true });
    this.elements.messageInput.dispatchEvent(event);
  }

  // Switch between dark and light. When an origin element is given (the theme
  // button), the new theme spreads out from it as a growing circle. Browsers
  // without the View Transitions API, and users who prefer reduced motion,
  // get an instant switch.
  toggleTheme(origin) {
    const root = document.documentElement;
    const apply = () => {
      const isDark = root.classList.toggle("dark");
      localStorage.theme = isDark ? "dark" : "light";
      UIManager.syncThemeIcon();
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!origin || !document.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // far enough to cover the corner furthest from the button
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    // stop colour transitions so the new snapshot shows the final colours
    root.classList.add("theme-switching");
    const reveal = document.startViewTransition(apply);
    reveal.ready
      .then(() => {
        root.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 650,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
    reveal.finished.finally(() => root.classList.remove("theme-switching"));
  }

  // Show a sun in dark mode (switch to light) and a moon in light mode.
  static syncThemeIcon() {
    const icon = document.getElementById("theme-toggle-icon");
    if (!icon) return;
    const isDark = document.documentElement.classList.contains("dark");
    icon.innerHTML = isDark
      ? `<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />`
      : `<path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />`;
  }

  toggleWideMode() {
    const mainContainer = document.getElementById("main");
    if (document.documentElement.classList.contains("wide-mode")) {
      document.documentElement.classList.remove("wide-mode");
      mainContainer.classList.remove("max-w-full");
      mainContainer.classList.add("max-w-3xl");
      localStorage.wideMode = "false";
    } else {
      document.documentElement.classList.add("wide-mode");
      mainContainer.classList.remove("max-w-3xl");
      mainContainer.classList.add("max-w-full");
      localStorage.wideMode = "true";
    }
  }

  // Lift the hero away on the first message. Resolves once it has left.
  hideWelcome() {
    const hero = this.elements.welcomeMessage;
    if (!hero || hero.classList.contains("hidden") || hero.classList.contains("is-leaving")) return;
    hero.classList.add("is-leaving");
    const done = () => {
      hero.classList.remove("is-leaving");
      hero.classList.add("hidden");
    };
    hero.addEventListener("animationend", (e) => e.target === hero && done(), { once: true });
    // fallback if animations are disabled or the event never fires
    setTimeout(() => !hero.classList.contains("hidden") && done(), 900);
  }

  // Bring the hero back, e.g. after /clear.
  showWelcome() {
    const hero = this.elements.welcomeMessage;
    if (!hero) return;
    hero.classList.remove("hidden", "is-leaving");
    // restart the entrance animations
    hero.querySelectorAll("*").forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });
    this.updateGreeting();
  }

  isInProcessingState() {
    return this.isProcessing;
  }

  updateGreeting() {
    const hour = new Date().getHours();
    let greeting;

    if (hour >= 5 && hour < 12) {
      greeting = "Good morning. What would you like to know?";
    } else if (hour >= 12 && hour < 17) {
      greeting = "Good afternoon. What would you like to know?";
    } else if (hour >= 17 && hour < 22) {
      greeting = "Good evening. What would you like to know?";
    } else {
      greeting = "Still up? Ask away.";
    }

    this.elements.welcomeText.textContent = greeting;
  }
}
