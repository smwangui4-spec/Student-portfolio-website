const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");

if (menuToggle && siteNav) {
  const setNavigationOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    siteNav.classList.toggle("is-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (
      event.target.closest(".site-nav a") ||
      (!siteNav.contains(event.target) && !menuToggle.contains(event.target))
    ) {
      setNavigationOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setNavigationOpen(false);
      menuToggle.focus();
    }
  });
}

if (themeToggle) {
  const themeStorageKey = "samuel-portfolio-theme";
  const applyTheme = (theme) => {
    const isLight = theme === "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute(
      "aria-label",
      `Switch to ${isLight ? "dark" : "light"} theme`
    );
    const label = document.createElement("span");
    label.setAttribute("aria-hidden", "true");
    label.textContent = "◐";
    themeToggle.replaceChildren(label, document.createTextNode(` ${isLight ? "Dark" : "Light"} theme`));
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      isLight ? "#f5f8f4" : "#0b0f12"
    );
  };

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(themeStorageKey);
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
  const systemPrefersLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemPrefersLight ? "light" : "dark");

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // Keep the theme usable when storage is unavailable.
    }
  });
}

if (backToTop) {
  const updateBackToTop = () => {
    backToTop.hidden = window.scrollY < 500;
  };

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
}

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof message !== "string"
    ) {
      return;
    }

    const body = [
      `Full name: ${name}`,
      `Email address: ${email}`,
      `Phone number: ${phone || "Not provided"}`,
      "",
      message
    ].join("\n");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const encodedBody = encodeURIComponent(body);
    window.location.href = `mailto:samimwash46@gmail.com?subject=${subject}&body=${encodedBody}`;
  });
}

