/*
 * Arinaitwe Ignatius | Portfolio
 * Small, dependency-free scripts for the one-page site.
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ---------------------------------------------------------------
   * Navigation: mobile menu, sticky shadow and active section link
   * ------------------------------------------------------------- */
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");

  function closeMenu() {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]:not(.btn)');
  if ("IntersectionObserver" in window && sectionLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sectionLinks.forEach(function (a) {
      var section = document.querySelector(a.getAttribute("href"));
      if (section) spy.observe(section);
    });
  }

  /* ---------------------------------------------------------------
   * Scroll reveal: fade sections in and fill the skill meters
   * ------------------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (el) { revealer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------------------------------------------------------------
   * Package buttons: pre-select the package in the quote form
   * ------------------------------------------------------------- */
  var packageSelect = document.getElementById("package");
  document.querySelectorAll("[data-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (packageSelect) packageSelect.value = btn.getAttribute("data-package");
    });
  });

  /* ===============================================================
   * QUOTE FORM
   * Builds a ready-to-send message and opens WhatsApp or the
   * visitor's email app. No server needed.
   * ============================================================= */
  var WHATSAPP_NUMBER = "256789881479";
  var EMAIL = "ignatiusarinaitwe1@gmail.com";

  var form = document.getElementById("quote-form");
  if (form) {
    var errorBox = form.querySelector(".form-error");
    var via = "whatsapp";

    form.querySelectorAll("button[data-via]").forEach(function (btn) {
      btn.addEventListener("click", function () { via = btn.getAttribute("data-via"); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name;
      var message = form.elements.message;
      var ok = true;

      [name, message].forEach(function (field) {
        var empty = !field.value.trim();
        field.classList.toggle("invalid", empty);
        field.setAttribute("aria-invalid", String(empty));
        if (empty) ok = false;
      });

      errorBox.hidden = ok;
      if (!ok) {
        (name.value.trim() ? message : name).focus();
        return;
      }

      var business = form.elements.business.value.trim();
      var text =
        "Hello Ignatius, I'd like a quotation.\n\n" +
        "Name: " + name.value.trim() + "\n" +
        (business ? "Business: " + business + "\n" : "") +
        "Package: " + form.elements.package.value + "\n\n" +
        message.value.trim();

      if (via === "email") {
        window.location.href = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent("Website quotation request") +
          "&body=" + encodeURIComponent(text);
      } else {
        window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      }
    });
  }
  /* =========================== END QUOTE FORM ================== */

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
