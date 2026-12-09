(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector("[data-hdr]");
  var desktop = window.matchMedia("(min-width: 1024px)");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-solid", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var panel = document.getElementById("get-panel");
  var panelToggle = document.querySelector("[data-panel-toggle]");

  function openPanel() {
    panel.hidden = false;
    panelToggle.setAttribute("aria-expanded", "true");
    requestAnimationFrame(function () {
      panel.classList.add("is-open");
    });
    var first = panel.querySelector("a");
    if (first) first.focus();
    document.addEventListener("click", outsidePanel, true);
    document.addEventListener("keydown", panelKeys);
  }

  function closePanel(returnFocus) {
    panel.classList.remove("is-open");
    panel.hidden = true;
    panelToggle.setAttribute("aria-expanded", "false");
    document.removeEventListener("click", outsidePanel, true);
    document.removeEventListener("keydown", panelKeys);
    if (returnFocus) panelToggle.focus();
  }

  function outsidePanel(event) {
    if (panel.contains(event.target) || panelToggle.contains(event.target)) return;
    closePanel(false);
  }

  function panelKeys(event) {
    if (event.key === "Escape") closePanel(true);
  }

  if (panel && panelToggle) {
    panelToggle.setAttribute("role", "button");
    panelToggle.setAttribute("aria-expanded", "false");
    panelToggle.addEventListener("click", function (event) {
      if (!desktop.matches) return;
      event.preventDefault();
      if (panel.hidden) openPanel();
      else closePanel(true);
    });
  }

  var menu = document.getElementById("menu");
  var menuToggle = document.querySelector("[data-menu-toggle]");

  function openMenu() {
    menu.hidden = false;
    root.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    document.addEventListener("keydown", menuKeys);
    var first = menu.querySelector("a");
    if (first) first.focus();
  }

  function closeMenu(returnFocus) {
    menu.hidden = true;
    root.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    document.removeEventListener("keydown", menuKeys);
    if (returnFocus) menuToggle.focus();
  }

  function menuKeys(event) {
    if (event.key === "Escape") closeMenu(true);
  }

  if (menu && menuToggle) {
    menuToggle.setAttribute("role", "button");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.addEventListener("click", function (event) {
      event.preventDefault();
      if (menu.hidden) openMenu();
      else closeMenu(true);
    });
    desktop.addEventListener("change", function (event) {
      if (event.matches && !menu.hidden) closeMenu(false);
    });
  }

  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }
})();
