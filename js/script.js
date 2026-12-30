document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!navToggle || !navLinks) {
    return;
  }

  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  const toggleMenu = () => {
    const isOpen = navLinks.classList.toggle("is-open");

    navToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  };

  // Toggle mobile navigation
  navToggle.addEventListener("click", toggleMenu);

  // Close menu after selecting a navigation link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close when clicking outside the navigation
  document.addEventListener("click", (event) => {
    const clickedInsideNav =
      navLinks.contains(event.target) ||
      navToggle.contains(event.target);

    if (!clickedInsideNav) {
      closeMenu();
    }
  });

  // Close with Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      navToggle.focus();
    }
  });

  // Reset mobile menu when returning to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });
});
(() => {
  const ID = "G-C9CJQXSVK6";
  const read = () => { try { return localStorage.getItem("analytics"); } catch { return null; } };
  const load = () => {
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.append(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", ID);
  };
  if (read() === "yes") return load();
  if (read() === "no") return;
  const box = document.createElement("div");
  box.className = "consent";
  box.innerHTML = '<p>May this site use Google Analytics cookies to count visits?</p><button class="button button-primary" data-v="yes">Allow</button><button class="button button-secondary" data-v="no">Decline</button>';
  box.addEventListener("click", (e) => {
    const v = e.target.dataset.v;
    if (!v) return;
    try { localStorage.setItem("analytics", v); } catch {}
    box.remove();
    if (v === "yes") load();
  });
  document.body.append(box);
})();
