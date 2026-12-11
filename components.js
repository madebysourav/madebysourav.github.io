
// Global Header and Footer


// Global Mobile Navigation

document.addEventListener("componentsLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!menuToggle || !navLinks) return;

  function closeMenu() {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  // Open and close mobile menu
  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

  });

  // Close menu after clicking a navigation link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu when clicking outside
  document.addEventListener("click", event => {

    if (!event.target.closest("#global-header")) {
      closeMenu();
    }

  });

  // Close menu using Escape key
  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });

  // Reset menu when switching to desktop
  window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {
      closeMenu();
    }

  });

});


(() => {

  // Find the root directory of the website
  const siteRoot = new URL(
    "./",
    document.currentScript.src
  );

  async function loadComponent(id, file) {

    const container = document.getElementById(id);

    if (!container) return;

    try {

      const response = await fetch(
        new URL(file, siteRoot)
      );

      if (!response.ok) {
        throw new Error(`Unable to load ${file}`);
      }

      container.innerHTML = await response.text();

      // Fix navigation links on every page
      container.querySelectorAll("a[href]").forEach(link => {

        const href = link.getAttribute("href");

        if (
          !href ||
          href.startsWith("#") ||
          href.startsWith("/") ||
          /^[a-z][a-z0-9+.-]*:/i.test(href)
        ) {
          return;
        }

        link.href = new URL(href, siteRoot).href;

      });

    } catch (error) {

      console.error("Component loading error:", error);

    }

  }


  async function initializeComponents() {

    await Promise.all([

      loadComponent(
        "global-header",
        "components/header.html"
      ),

      loadComponent(
        "global-footer",
        "components/footer.html"
      )

    ]);

    // Automatically update copyright year
    const year = document.getElementById("year");

    if (year) {
      year.textContent = new Date().getFullYear();
    }

    // Notify other scripts that components are ready
    document.dispatchEvent(
      new Event("componentsLoaded")
    );

  }


  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeComponents
    );

  } else {

    initializeComponents();

  }

})();

// Hide Header on Scroll Down
// Show Header on Scroll Up

document.addEventListener("componentsLoaded", () => {

  const header = document.getElementById("global-header");

  if (!header) return;

  let lastScrollY = Math.max(0, window.scrollY);
  const scrollThreshold = 5;

  window.addEventListener("scroll", () => {

    const currentScrollY = Math.max(0, window.scrollY);

    // Always show header near the top
    if (currentScrollY <= 80) {

      header.classList.remove("header-hidden");
      lastScrollY = currentScrollY;
      return;

    }

    // Ignore very small scroll movements
    if (Math.abs(currentScrollY - lastScrollY) < scrollThreshold) {
      return;
    }

    if (currentScrollY > lastScrollY) {

      // Scrolling down
      header.classList.add("header-hidden");

    } else {

      // Scrolling up
      header.classList.remove("header-hidden");

    }

    lastScrollY = currentScrollY;

  }, { passive: true });

  // Reveal header when navigating with the keyboard
  header.addEventListener("focusin", () => {
    header.classList.remove("header-hidden");
  });

});


// =================================
// GLOBAL DARK MODE
// =================================

(() => {

  const root = document.documentElement;

  const storageKey = "portfolio-theme";


  // Get saved theme

  function getSavedTheme() {

    try {

      return localStorage.getItem(storageKey);

    } catch {

      return null;

    }

  }


  // Apply selected theme

  function applyTheme(theme) {

    root.setAttribute("data-theme", theme);

    const toggle = document.getElementById(
      "theme-toggle"
    );

    if (toggle) {

      const isDark = theme === "dark";

      const label = isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);

    }

  }


  // Set initial theme

  const savedTheme = getSavedTheme();

  const initialTheme =
  savedTheme === "dark" ? "dark" : "light";

  applyTheme(initialTheme);


  // Initialise after global header loads

  function initializeThemeToggle() {

    const toggle = document.getElementById(
      "theme-toggle"
    );

    if (!toggle) return;

    if (toggle.dataset.initialized === "true") return;

    toggle.dataset.initialized = "true";

    applyTheme(root.getAttribute("data-theme"));


    toggle.addEventListener("click", () => {

      const currentTheme =
        root.getAttribute("data-theme");

      const newTheme =
        currentTheme === "dark" ? "light" : "dark";

      applyTheme(newTheme);

      try {

        localStorage.setItem(storageKey, newTheme);

      } catch {

        // Theme still works if storage is unavailable.

      }

    });

  }


  // Wait for dynamically loaded header

  document.addEventListener(
    "componentsLoaded",
    initializeThemeToggle
  );

  initializeThemeToggle();



})();

