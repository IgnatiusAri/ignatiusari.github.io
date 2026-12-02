/*
 * Arinaitwe Ignatius | Portfolio
 * Small, dependency-free scripts shared by every page.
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
   * Theme toggle (light / dark)
   * The page follows the system theme by default. The inline script in
   * <head> applies a saved choice before first paint. Toggling picks the
   * opposite of what is shown now; choosing the system theme again
   * clears the saved value so the page follows the system once more.
   * ------------------------------------------------------------- */
  var schemeMeta = document.querySelector('meta[name="color-scheme"]');
  var systemDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var STORE_KEY = "color-scheme";

  function systemScheme() { return systemDark && systemDark.matches ? "dark" : "light"; }
  function shownScheme() {
    var c = schemeMeta ? schemeMeta.content : "";
    return c === "light" || c === "dark" ? c : systemScheme();
  }

  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!schemeMeta) return;
      var target = shownScheme() === "dark" ? "light" : "dark";
      try {
        if (target === systemScheme()) localStorage.removeItem(STORE_KEY);
        else localStorage.setItem(STORE_KEY, target);
      } catch (e) { /* storage blocked: still switch for this page view */ }
      schemeMeta.content = target === systemScheme() ? "light dark" : target;
    });
  });

  // Keep other open tabs in sync.
  window.addEventListener("storage", function (e) {
    if (e.key === STORE_KEY && schemeMeta) schemeMeta.content = e.newValue || "light dark";
  });

  /* ---------------------------------------------------------------
   * Sticky reach-out bar: appears after the hero, hides while the
   * contact form is on screen (it would only repeat it).
   * ------------------------------------------------------------- */
  var ctaBar = document.querySelector(".cta-bar");
  if (ctaBar) {
    var contactInView = false;
    var updateBar = function () {
      ctaBar.classList.toggle("show", window.scrollY > 420 && !contactInView);
    };
    var contactSection = document.getElementById("contact");
    if (contactSection && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        contactInView = entries[0].isIntersecting;
        updateBar();
      }, { threshold: 0.15 }).observe(contactSection);
    }
    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar();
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

  /* =============================================================
   * QUOTE FORM
   * "Send request" emails the lead through Formspree
   * (https://formspree.io), a free form service that needs no
   * server. Leads go to the email set on the Formspree form
   * (ignatiusarinaitwe1@gmail.com); change it in the Formspree dashboard.
   * After sending, the visitor can send a copy on WhatsApp.
   * "Send on WhatsApp instead" skips email and opens WhatsApp.
   * ============================================================= */
  var WHATSAPP_NUMBER = "256789881479";
  var FORM_ENDPOINT = "https://formspree.io/f/meagynge";

  var form = document.getElementById("quote-form");
  if (form) {
    var errorBox = form.querySelector(".form-error");
    var successBox = form.querySelector(".form-success");
    var sendBtn = form.querySelector('button[data-via="email"]');
    var waCopy = document.getElementById("wa-copy");
    var resetBtn = document.getElementById("form-reset");
    var via = "email";

    var whatsappLink = function (text) {
      return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
    };

    var showError = function (msg) {
      errorBox.textContent = msg;
      errorBox.hidden = false;
    };

    var markField = function (field, bad) {
      field.classList.toggle("invalid", bad);
      field.setAttribute("aria-invalid", String(bad));
    };

    // Show or hide everything in the form except the success panel.
    var showSuccess = function (show) {
      Array.prototype.forEach.call(form.children, function (el) {
        if (el === successBox || el.type === "hidden" || el.classList.contains("hp")) return;
        el.style.display = show ? "none" : "";
      });
      errorBox.hidden = true;
      successBox.hidden = !show;
      if (show) successBox.focus();
    };

    form.querySelectorAll("button[data-via]").forEach(function (btn) {
      btn.addEventListener("click", function () { via = btn.getAttribute("data-via"); });
    });

    // Clear a field's red border as soon as the visitor starts fixing it.
    form.addEventListener("input", function (e) {
      if (e.target.classList.contains("invalid")) markField(e.target, false);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = f.name.value.trim();
      var phone = f.phone.value.trim();
      var email = f.email.value.trim();
      var message = f.message.value.trim();

      // Bots fill the hidden field; quietly pretend it worked.
      if (f._gotcha.value) { showSuccess(true); return; }

      var emailBad = email !== "" && !f.email.checkValidity();
      var noContact = via === "email" && !phone && !email;
      markField(f.name, !name);
      markField(f.message, !message);
      markField(f.phone, noContact);
      markField(f.email, noContact || emailBad);

      if (!name || !message || noContact || emailBad) {
        showError(emailBad
          ? "That email address doesn't look right. Please check it."
          : "Please add your name, a phone number or email, and a short message.");
        var first = form.querySelector(".invalid");
        if (first) first.focus();
        return;
      }
      errorBox.hidden = true;

      var business = f.business.value.trim();
      var text =
        "Hello Ignatius, I'd like a quotation.\n\n" +
        "Name: " + name + "\n" +
        (business ? "Business: " + business + "\n" : "") +
        (phone ? "Phone: " + phone + "\n" : "") +
        (email ? "Email: " + email + "\n" : "") +
        "Package: " + f.package.value + "\n\n" +
        message;

      if (via === "whatsapp") {
        window.open(whatsappLink(text), "_blank", "noopener");
        return;
      }

      var data = {
        name: name,
        business: business || "-",
        phone: phone || "-",
        package: f.package.value,
        message: message,
        _subject: "New quotation request from " + name
      };
      // Formspree checks "email" is a real address and uses it for Reply.
      if (email) data.email = email;

      sendBtn.disabled = true;
      sendBtn.textContent = "Sending…";

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (json) {
            json.ok = res.ok && json.ok !== false;
            return json;
          });
        })
        .then(function (json) {
          if (!json.ok) {
            // The service answered but refused (e.g. monthly limit reached).
            var refused = new Error(json.error || (json.errors && json.errors.map(function (x) { return x.message; }).join("; ")) || "Send failed");
            refused.fromService = true;
            throw refused;
          }
          waCopy.href = whatsappLink(text);
          showSuccess(true);
        })
        .catch(function (err) {
          if (window.console) console.error("Quote form:", err);
          showError(err && err.fromService
            ? "Sorry, your request couldn't be sent right now. Please use \"Send on WhatsApp instead\" and I'll reply there."
            : "Sorry, your request couldn't be sent. Check your internet and try again, or use \"Send on WhatsApp instead\".");
        })
        .then(function () {
          sendBtn.disabled = false;
          sendBtn.textContent = "Send request";
        });
    });

    resetBtn.addEventListener("click", function () {
      form.reset();
      showSuccess(false);
      form.elements.name.focus();
    });
  }
  /* =========================== END QUOTE FORM ================== */

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
