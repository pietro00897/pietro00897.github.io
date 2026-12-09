// Content and language navigation work without this enhancement.
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

if (menuButton && mobileMenu) {
  const mobile = window.matchMedia("(max-width: 1000px)");

  function closeMenu(returnFocus = false) {
    mobileMenu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", menuButton.dataset.openLabel);
    if (returnFocus) menuButton.focus();
  }

  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    mobileMenu.hidden = !open;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? menuButton.dataset.closeLabel : menuButton.dataset.openLabel);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.hidden) closeMenu(true);
  });

  mobileMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    closeMenu();
    // Keep keyboard focus at the destination instead of in the hidden menu.
    const section = document.querySelector(link.hash);
    if (section) {
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (!mobileMenu.hidden && !event.target.closest(".site-header")) closeMenu();
  });

  mobileMenu.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !mobileMenu.contains(event.relatedTarget) && event.relatedTarget !== menuButton) closeMenu();
  });

  mobile.addEventListener("change", () => {
    const focusedInMenu = mobileMenu.contains(document.activeElement) || document.activeElement === menuButton;
    closeMenu();
    if (focusedInMenu && !mobile.matches) document.querySelector(".desktop-nav a")?.focus();
  });

  // Enhance only after all required handlers are installed.
  menuButton.hidden = false;
  document.documentElement.classList.add("menu-ready");
}

document.querySelectorAll("[data-language-link]").forEach((link) => {
  const destination = new URL(link.href);
  destination.hash = window.location.hash;
  link.href = destination.href;
  window.addEventListener("hashchange", () => {
    destination.hash = window.location.hash;
    link.href = destination.href;
  });
});

document.querySelectorAll("[data-print]").forEach((button) => {
  button.hidden = false;
  button.addEventListener("click", () => window.print());
});

// Scroll reveal and the powered trace on the left edge. Content stays visible without this.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  document.documentElement.classList.add("js-reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

const scrollPulse = document.getElementById("scrollPulse");
if (scrollPulse) {
  const updatePulse = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    scrollPulse.style.height = `${Math.min(100, progress * 100)}%`;
  };
  window.addEventListener("scroll", updatePulse, { passive: true });
  updatePulse();
}
