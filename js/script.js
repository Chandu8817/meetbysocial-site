/* ==========================================================================
   MeetBySocial IT Solutions — site script
   - Mobile nav toggle
   - Testimonial carousel
   - Contact / query forms -> validated, then opened as a pre-filled
     WhatsApp chat (wa.me) so every enquiry lands as a WhatsApp query
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- WhatsApp business numbers ---------------- */
  // Country code 91 (India) + number, digits only, no leading zero/plus.
  var WHATSAPP_NUMBERS = {
    harmeet: "917354729021",
    chandrashekhar: "917000471739"
  };
  var DEFAULT_WHATSAPP = WHATSAPP_NUMBERS.chandrashekhar;

  /* ---------------- Mobile nav ---------------- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------- Testimonial carousel ---------------- */
  function initTestimonials() {
    var track = document.querySelector(".t-track");
    if (!track) return;
    var cards = track.children;
    if (!cards.length) return;
    var index = 0;

    function perView() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 920) return 2;
      return 3;
    }

    function update() {
      var pv = perView();
      var max = Math.max(0, cards.length - pv);
      if (index > max) index = max;
      var cardWidth = cards[0].getBoundingClientRect().width;
      var gap = 22;
      track.style.transform = "translateX(" + (-(cardWidth + gap) * index) + "px)";
    }

    document.querySelectorAll("[data-t-next]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pv = perView();
        var max = Math.max(0, cards.length - pv);
        index = index >= max ? 0 : index + 1;
        update();
      });
    });
    document.querySelectorAll("[data-t-prev]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pv = perView();
        var max = Math.max(0, cards.length - pv);
        index = index <= 0 ? max : index - 1;
        update();
      });
    });
    window.addEventListener("resize", update);
    update();

    // gentle auto-advance
    setInterval(function () {
      var pv = perView();
      var max = Math.max(0, cards.length - pv);
      index = index >= max ? 0 : index + 1;
      update();
    }, 6000);
  }

  /* ---------------- Form validation + WhatsApp handoff ---------------- */
  function validateField(field) {
    var input = field.querySelector("input, select, textarea");
    if (!input) return true;
    var value = input.value.trim();
    var valid = true;

    if (input.hasAttribute("required") && !value) valid = false;
    if (valid && input.type === "email" && value) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (valid && input.dataset.phone && value) {
      valid = /^[0-9+\-\s]{7,15}$/.test(value);
    }

    field.classList.toggle("has-error", !valid);
    return valid;
  }

  function buildWhatsAppMessage(form) {
    var get = function (name) {
      var el = form.querySelector('[name="' + name + '"]');
      return el ? el.value.trim() : "";
    };
    var lines = ["New enquiry from meetbysocial.in website:"];
    var name = get("name");
    var phone = get("phone");
    var email = get("email");
    var service = get("service");
    var message = get("message");

    if (name) lines.push("Name: " + name);
    if (phone) lines.push("Phone: " + phone);
    if (email) lines.push("Email: " + email);
    if (service) lines.push("Service interested in: " + service);
    if (message) lines.push("Message: " + message);

    return lines.join("\n");
  }

  function initForms() {
    var forms = document.querySelectorAll("[data-whatsapp-form]");
    forms.forEach(function (form) {
      var status = form.querySelector(".form-status");

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        var fields = form.querySelectorAll(".field");
        var allValid = true;
        fields.forEach(function (field) {
          if (!validateField(field)) allValid = false;
        });

        if (!allValid) {
          if (status) {
            status.textContent = "Please fill the required fields correctly.";
            status.className = "form-status show err";
          }
          return;
        }

        var target = form.dataset.whatsappTarget && WHATSAPP_NUMBERS[form.dataset.whatsappTarget]
          ? WHATSAPP_NUMBERS[form.dataset.whatsappTarget]
          : DEFAULT_WHATSAPP;

        var text = buildWhatsAppMessage(form);
        var url = "https://wa.me/" + target + "?text=" + encodeURIComponent(text);

        if (status) {
          status.textContent = "Thanks! Opening WhatsApp to send your query…";
          status.className = "form-status show ok";
        }

        window.open(url, "_blank", "noopener");
        form.reset();
      });

      form.querySelectorAll(".field input, .field select, .field textarea").forEach(function (input) {
        input.addEventListener("blur", function () {
          validateField(input.closest(".field"));
        });
      });
    });
  }

  /* ---------------- Direct WhatsApp CTA buttons ---------------- */
  function initWaButtons() {
    document.querySelectorAll("[data-wa-chat]").forEach(function (btn) {
      var target = btn.dataset.waChat && WHATSAPP_NUMBERS[btn.dataset.waChat]
        ? WHATSAPP_NUMBERS[btn.dataset.waChat]
        : DEFAULT_WHATSAPP;
      var msg = btn.dataset.waMessage || "Hi MeetBySocial IT Solutions, I'd like to know more about your services.";
      btn.setAttribute("href", "https://wa.me/" + target + "?text=" + encodeURIComponent(msg));
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener");
    });
  }

  /* ---------------- Footer year ---------------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initTestimonials();
    initForms();
    initWaButtons();
    initYear();
  });
})();
