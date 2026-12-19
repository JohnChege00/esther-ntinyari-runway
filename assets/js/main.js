(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const savedTheme = localStorage.getItem("esther-runway-theme");
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      localStorage.setItem("esther-runway-theme", next);
      toggle.setAttribute("aria-label", next === "light" ? "Switch to dark theme" : "Switch to light theme");
    });
  }
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
  const currentPath = window.location.pathname.replace(/\/$/, "");
  document.querySelectorAll(".primary-nav a").forEach(link => {
    const target = new URL(link.href).pathname.replace(/\/$/, "");
    if (target === currentPath) link.setAttribute("aria-current", "page");
  });
})();