import styles from "./App.module.css";
import { contact, heroQuotes } from "./content.ts";
import { buildContactHref } from "./mailto.ts";

type ThemeMode = "light" | "dark";

const SECTION_IDS: string[] = [
  "top",
  "about",
  "tech-stack",
  "projects",
  "education",
  "experience",
  "certifications",
  "contact",
];

const HEADING_FOR_SECTION: Record<string, string> = {
  top: "hero-heading",
  about: "about-heading",
  "tech-stack": "tech-stack-heading",
  projects: "projects-heading",
  education: "education-heading",
  experience: "experience-heading",
  certifications: "certifications-heading",
  contact: "contact-heading",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUN_PATHS = `<circle cx="12" cy="12" r="3.6" /><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />`;
const MOON_PATHS = `<path d="M20 13.2A8.1 8.1 0 1 1 10.8 4 6.6 6.6 0 0 0 20 13.2Z" />`;

let focusToken = 0;

function focusSection(sectionId: string): void {
  const headingId = HEADING_FOR_SECTION[sectionId];
  if (!headingId) return;
  const heading = document.getElementById(headingId);
  if (!heading) return;
  const token = ++focusToken;
  let done = false;
  const cleanup = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
    window.removeEventListener("pointerdown", cancel);
  };
  const cancel = () => {
    done = true;
    cleanup();
  };
  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchstart", cancel, { passive: true, once: true });
  window.addEventListener("pointerdown", cancel, { passive: true, once: true });
  const deadline = performance.now() + 10_000;
  const check = () => {
    if (done || token !== focusToken) {
      cleanup();
      return;
    }
    const rect = heading.getBoundingClientRect();
    if (rect.top >= 0 && rect.top < window.innerHeight) {
      done = true;
      cleanup();
      heading.focus({ preventScroll: true });
    } else if (performance.now() < deadline) {
      requestAnimationFrame(check);
    } else {
      cleanup();
    }
  };
  requestAnimationFrame(check);
}

function storedTheme(): ThemeMode | null {
  try {
    const stored = localStorage.getItem("color-scheme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }
  return null;
}

function systemTheme(): ThemeMode {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function resolvedTheme(): ThemeMode {
  const stored = storedTheme();
  if (stored) return stored;
  // Storage can fail; paintTheme still records the applied theme on <html>.
  const applied = document.documentElement.dataset.theme;
  if (applied === "light" || applied === "dark") return applied;
  return systemTheme();
}

function paintTheme(mode: ThemeMode): void {
  document.documentElement.dataset.theme = mode;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = mode;
  const themeColor = mode === "dark" ? "#0a0a0f" : "#e9e9ed";
  for (const tag of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    tag.content = themeColor;
  }
}

function syncThemeButton(button: HTMLButtonElement | null, mode: ThemeMode): void {
  if (!button) return;
  button.setAttribute(
    "aria-label",
    mode === "dark" ? "Switch to light theme" : "Switch to dark theme",
  );
  const svg = button.querySelector("svg");
  if (svg) svg.innerHTML = mode === "dark" ? SUN_PATHS : MOON_PATHS;
}

function applyTheme(button: HTMLButtonElement | null, mode: ThemeMode): void {
  try {
    localStorage.setItem("color-scheme", mode);
  } catch {
    // The theme still applies for this page view.
  }
  paintTheme(mode);
  syncThemeButton(button, mode);
}

function setupTheme(): void {
  const button = document.querySelector<HTMLButtonElement>("#theme-toggle");
  syncThemeButton(button, resolvedTheme());
  button?.addEventListener("click", () => {
    const next: ThemeMode = resolvedTheme() === "dark" ? "light" : "dark";
    const update = () => applyTheme(button, next);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> };
    };
    if (reduced || !doc.startViewTransition) {
      update();
      return;
    }
    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const transition = doc.startViewTransition(update);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 380,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // View transition was skipped or interrupted; theme already applied.
      });
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    if (storedTheme()) return;
    const next: ThemeMode = event.matches ? "dark" : "light";
    paintTheme(next);
    syncThemeButton(button, next);
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== "color-scheme") return;
    const next =
      event.newValue === "light" || event.newValue === "dark" ? event.newValue : systemTheme();
    paintTheme(next);
    syncThemeButton(button, next);
  });
}

function setupActiveSection(): (id: string) => void {
  const headerLinks = [...document.querySelectorAll<HTMLAnchorElement>('header a[href^="#"]')];
  const navGroup = document.querySelector<HTMLElement>(`.${styles.navGroup}`);
  const navLinks = [...(navGroup?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [])];
  if (navGroup && !navGroup.querySelector(`.${styles.navIndicator}`)) {
    const bubble = document.createElement("span");
    bubble.className = styles.navIndicator;
    bubble.setAttribute("aria-hidden", "true");
    navGroup.setAttribute("data-idle", "");
    navGroup.prepend(bubble);
  }
  const tabBar = document.querySelector<HTMLElement>('nav[aria-label="Sections"]');
  const tabLinks = [...(tabBar?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [])];
  let active = "top";

  const syncNavBubble = () => {
    if (!navGroup) return;
    const current = navLinks.find((link) => link.hash === `#${active}`);
    if (!current || current.offsetWidth === 0) return;
    navGroup.style.setProperty("--nav-x", `${current.offsetLeft}px`);
    navGroup.style.setProperty("--nav-w", `${current.offsetWidth}px`);
    navGroup.removeAttribute("data-idle");
  };

  const render = () => {
    for (const link of headerLinks) {
      if (link.hash === `#${active}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    syncNavBubble();
    const index = tabLinks.findIndex((link) => link.hash === `#${active}`);
    if (tabBar && index >= 0) {
      tabBar.style.setProperty("--tab-index", String(index));
      tabBar.removeAttribute("data-idle");
    }
    tabLinks.forEach((link, linkIndex) => {
      if (linkIndex === index) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };
  render();
  window.addEventListener("resize", syncNavBubble, { passive: true });

  const setActive = (id: string) => {
    if (!SECTION_IDS.includes(id) || id === active) return;
    active = id;
    render();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  for (const id of SECTION_IDS) {
    const element = document.getElementById(id);
    if (element) observer.observe(element);
  }
  return setActive;
}

function setupInternalAnchors(setActiveSection: (id: string) => void): void {
  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const anchor =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
        : null;
    if (!anchor) return;
    const id = anchor.hash.slice(1);
    if (SECTION_IDS.includes(id)) setActiveSection(id);
    focusSection(id);
  });
}

function setupHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>("header");
  if (!header) return;
  let lastY = window.scrollY;
  let raf = 0;
  let pending: boolean | null = null;
  const apply = () => {
    raf = 0;
    if (pending === null) return;
    header.classList.toggle(styles.headerWrapHidden, pending);
    pending = null;
  };
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 4) {
        lastY = y;
        return;
      }
      if (y > lastY && y > 96) pending = true;
      else if (y < lastY) pending = false;
      lastY = y;
      if (!raf) raf = requestAnimationFrame(apply);
    },
    { passive: true },
  );
}

function setupQuote(): void {
  const visibleQuote = document.querySelector<HTMLParagraphElement>(
    '#top blockquote[aria-hidden="true"] p',
  );
  const card = visibleQuote?.closest<HTMLElement>("div");
  const attribution = document.querySelector<HTMLElement>(
    '#top blockquote[aria-hidden="true"] + footer',
  );
  const hiddenQuote = document.querySelector<HTMLParagraphElement>(
    "#top blockquote.visually-hidden p",
  );
  if (!visibleQuote || !card || heroQuotes.length === 0) return;

  let index = 0;
  let chars = heroQuotes[0]?.text.length ?? 0;
  let timer: number | undefined;
  let onScreen = true;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const render = () => {
    const quote = heroQuotes[index];
    if (!quote) return;
    visibleQuote.textContent = `“${quote.text.slice(0, chars)}”`;
    const attributionText = `— ${quote.attribution}`;
    if (attribution && attribution.textContent !== attributionText) {
      attribution.textContent = attributionText;
    }
    // The hidden copy is exposed to assistive tech; update it once per quote,
    // not on every 45ms typing tick.
    const fullQuote = `“${quote.text}”`;
    if (hiddenQuote && hiddenQuote.textContent !== fullQuote) {
      hiddenQuote.textContent = fullQuote;
    }
  };

  const stop = () => {
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timer = undefined;
    }
  };

  const tick = () => {
    stop();
    const quote = heroQuotes[index];
    if (!quote || !onScreen || heroQuotes.length < 2) return;
    const full = quote.text.length;
    if (reduced) {
      chars = full;
      render();
      return;
    }
    if (chars < full) {
      chars += 1;
      render();
      timer = window.setTimeout(tick, 45);
    } else {
      timer = window.setTimeout(() => {
        index = (index + 1) % heroQuotes.length;
        chars = 1;
        render();
        tick();
      }, 6000);
    }
  };

  render();
  tick();
  if (typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver((entries) => {
      onScreen = entries[0]?.isIntersecting ?? true;
      if (onScreen) tick();
      else stop();
    }).observe(card);
  }
}

function setupContact(): void {
  const dialog = document.getElementById("message-dialog") as HTMLDialogElement | null;
  const form = dialog?.querySelector<HTMLFormElement>("#contact-form");
  if (!dialog || !form) return;

  const compose = dialog.querySelector<HTMLButtonElement>('button[form="contact-form"]');
  const copyMessage = dialog.querySelector<HTMLButtonElement>("#copy-message");
  const openButton = document.getElementById("open-message") as HTMLButtonElement | null;
  const closeButton = dialog.querySelector<HTMLButtonElement>('button[aria-label="Close dialog"]');
  const nameInput = form.querySelector<HTMLInputElement>('[name="name"]');
  const emailInput = form.querySelector<HTMLInputElement>('[name="email"]');
  const subjectInput = form.querySelector<HTMLInputElement>('[name="subject"]');
  const messageInput = form.querySelector<HTMLTextAreaElement>('[name="message"]');
  const topicSelect = form.querySelector<HTMLSelectElement>('[name="topic"]');
  if (!nameInput || !emailInput || !subjectInput || !messageInput || !topicSelect) return;
  const copyStatus = document.getElementById("copy-status") as HTMLOutputElement | null;
  const contactEmail = contact.email;

  let mailtoTimer: number | undefined;
  let lastMessage = "";
  const status = dialog.querySelector<HTMLOutputElement>("#message-status");

  const fieldFor = (field: string): HTMLInputElement | HTMLTextAreaElement | null => {
    if (field === "name") return nameInput;
    if (field === "email") return emailInput;
    if (field === "subject") return subjectInput;
    if (field === "message") return messageInput;
    return null;
  };

  const clearErrors = () => {
    for (const error of dialog.querySelectorAll('[id$="-error"]')) error.remove();
    for (const field of [nameInput, emailInput, subjectInput, messageInput]) {
      field.setAttribute("aria-invalid", "false");
      const fieldName = field.getAttribute("name");
      if (fieldName === "subject") field.setAttribute("aria-describedby", "subject-hint");
      else if (fieldName === "message") field.setAttribute("aria-describedby", "message-hint");
      else field.removeAttribute("aria-describedby");
    }
  };

  const clearStatus = () => {
    if (!status) return;
    status.className = "visually-hidden";
    status.textContent = "";
  };

  const showError = (fieldName: string, message: string): HTMLElement | null => {
    const field = fieldFor(fieldName);
    if (!field) return null;
    const error = document.createElement("span");
    error.id = `${fieldName}-error`;
    error.className = styles.fieldError;
    error.setAttribute("role", "alert");
    error.textContent = message;
    field.closest(`.${styles.formField}`)?.append(error);
    field.setAttribute("aria-invalid", "true");
    field.setAttribute(
      "aria-describedby",
      fieldName === "subject"
        ? "subject-hint subject-error"
        : fieldName === "message"
          ? "message-hint message-error"
          : `${fieldName}-error`,
    );
    return field;
  };

  const showStatus = (message: string) => {
    if (!status) return;
    status.className = styles.formStatus;
    status.textContent = message;
    status.focus({ preventScroll: true });
  };

  const stopMailto = () => {
    if (mailtoTimer !== undefined) {
      window.clearTimeout(mailtoTimer);
      mailtoTimer = undefined;
    }
  };

  const reset = () => {
    clearErrors();
    clearStatus();
    stopMailto();
    lastMessage = "";
    if (copyMessage) copyMessage.hidden = true;
    if (compose) compose.disabled = false;
  };

  openButton?.addEventListener("click", () => {
    reset();
    dialog.showModal();
    nameInput.focus();
  });
  closeButton?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", stopMailto);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  const onEdit = () => {
    stopMailto();
    clearErrors();
    clearStatus();
    lastMessage = "";
    if (copyMessage) copyMessage.hidden = true;
    if (compose) compose.disabled = false;
  };
  for (const field of [nameInput, emailInput, subjectInput, messageInput]) {
    field.addEventListener("input", onEdit);
  }
  topicSelect.addEventListener("change", onEdit);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const required = [
      { name: "name", label: "Name", value: nameInput.value },
      { name: "email", label: "Email", value: emailInput.value },
      { name: "subject", label: "Subject", value: subjectInput.value },
      { name: "message", label: "Message", value: messageInput.value },
    ];
    const invalids = required.filter(
      (field) =>
        field.value.trim() === "" ||
        (field.name === "email" && !EMAIL_PATTERN.test(field.value.trim())),
    );
    if (invalids.length > 0) {
      clearStatus();
      clearErrors();
      let firstInvalid: HTMLElement | null = null;
      for (const invalid of invalids) {
        const field = showError(
          invalid.name,
          invalid.value.trim() === ""
            ? `${invalid.label} is required.`
            : "Enter a valid email address.",
        );
        if (!firstInvalid && field) firstInvalid = field;
      }
      firstInvalid?.focus();
      return;
    }
    clearErrors();
    clearStatus();
    if (compose) compose.disabled = true;
    const href = buildContactHref({
      email: contactEmail,
      topic: topicSelect.value,
      name: nameInput.value,
      fromEmail: emailInput.value,
      subject: subjectInput.value,
      message: messageInput.value,
    });
    lastMessage = `To: ${contactEmail}\nSubject: [${topicSelect.value}] ${subjectInput.value}\n\nName: ${nameInput.value}\nEmail: ${emailInput.value}\n\n${messageInput.value}`;
    if (copyMessage) copyMessage.hidden = false;
    showStatus(
      `Opening your email app with this message ready to send. If nothing opens, email ${contactEmail} directly or copy the message below.`,
    );
    mailtoTimer = window.setTimeout(() => {
      window.location.href = href;
    }, 350);
  });

  copyMessage?.addEventListener("click", async () => {
    if (!lastMessage) return;
    try {
      await navigator.clipboard.writeText(lastMessage);
      showStatus("Message copied. Paste it into your email app.");
    } catch {
      showStatus(`Copy failed. Email ${contactEmail} directly instead.`);
    }
  });

  const copyText = async (text: string, label: string) => {
    let message: string;
    try {
      await navigator.clipboard.writeText(text);
      message = `${label} copied.`;
    } catch {
      message = `Copy failed. Copy this manually: ${text}`;
    }
    if (!copyStatus) return;
    copyStatus.className = "visually-hidden";
    copyStatus.textContent = "";
    requestAnimationFrame(() => {
      copyStatus.className = styles.copyStatus;
      copyStatus.textContent = message;
    });
  };

  const copyEmail = document.getElementById("copy-email");
  const copyLink = document.getElementById("copy-link");
  copyEmail?.addEventListener("click", () => {
    void copyText(contactEmail, "Email address");
  });
  copyLink?.addEventListener("click", () => {
    void copyText(
      `${window.location.origin}${window.location.pathname}#contact`,
      "Link to contact section",
    );
  });
}

function setupLeaveConfirm(): void {
  const dialog = document.getElementById("leave-dialog") as HTMLDialogElement | null;
  if (!dialog) return;
  const text = dialog.querySelector<HTMLParagraphElement>("#leave-text");
  const cancel = dialog.querySelector<HTMLButtonElement>("#leave-cancel");
  const proceed = dialog.querySelector<HTMLButtonElement>("#leave-proceed");
  let pending: HTMLAnchorElement | null = null;

  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      dialog.open
    ) {
      return;
    }
    const anchor =
      event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (!anchor || anchor.dataset.leaveConfirmed === "true") return;
    let url: URL;
    try {
      url = new URL(anchor.href);
    } catch {
      return;
    }
    if (
      (url.protocol !== "http:" && url.protocol !== "https:") ||
      url.origin === window.location.origin
    ) {
      return;
    }
    event.preventDefault();
    pending = anchor;
    if (text)
      text.textContent = `You’re about to open ${url.hostname.replace(/^www\./, "")}. Continue?`;
    dialog.showModal();
  });

  cancel?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    const anchor = pending;
    pending = null;
    anchor?.focus({ preventScroll: true });
  });
  proceed?.addEventListener("click", () => {
    const anchor = pending;
    dialog.close();
    if (!anchor) return;
    if (anchor.isConnected) {
      anchor.dataset.leaveConfirmed = "true";
      anchor.click();
      delete anchor.dataset.leaveConfirmed;
    } else {
      window.open(anchor.href, "_blank", "noopener,noreferrer");
    }
  });
}

function runSetup(name: string, setup: () => void): void {
  try {
    setup();
  } catch (error) {
    console.error(`[enhance] ${name} failed`, error);
  }
}

runSetup("theme", setupTheme);
runSetup("active section", () => {
  setupInternalAnchors(setupActiveSection());
});
runSetup("header scroll", setupHeaderScroll);
runSetup("quote", setupQuote);
runSetup("contact", setupContact);
runSetup("leave confirm", setupLeaveConfirm);
