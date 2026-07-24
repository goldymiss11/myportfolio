(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.hidden = true;
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      burger.classList.toggle("open", !isOpen);
      burger.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ---------- Phone mask (+7 (___) ___-__-__) ---------- */
  var phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      var digits = phoneInput.value.replace(/\D/g, "");
      if (digits.startsWith("8")) digits = "7" + digits.slice(1);
      if (!digits.startsWith("7")) digits = "7" + digits;
      digits = digits.slice(0, 11);

      var out = "+7";
      if (digits.length > 1) out += " (" + digits.slice(1, 4);
      if (digits.length >= 4) out += ") " + digits.slice(4, 7);
      if (digits.length >= 7) out += "-" + digits.slice(7, 9);
      if (digits.length >= 9) out += "-" + digits.slice(9, 11);
      phoneInput.value = out;
    });
  }

  /* ---------- Form validation ---------- */
  var form = document.getElementById("leadForm");
  var success = document.getElementById("formSuccess");

  function setError(name, message) {
    var span = form.querySelector('[data-error-for="' + name + '"]');
    var field = form.querySelector('[name="' + name + '"]');
    if (span) span.textContent = message || "";
    if (field) {
      var wrap = field.closest(".field");
      if (wrap) wrap.classList.toggle("invalid", !!message);
    }
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      var name = form.name.value.trim();
      if (name.length < 2) {
        setError("name", "Введите имя");
        valid = false;
      } else {
        setError("name", "");
      }

      var phoneDigits = form.phone.value.replace(/\D/g, "");
      if (phoneDigits.length < 11) {
        setError("phone", "Введите корректный номер телефона");
        valid = false;
      } else {
        setError("phone", "");
      }

      if (!form.agree.checked) {
        setError("agree", "Необходимо согласие");
        valid = false;
      } else {
        setError("agree", "");
      }

      if (!valid) return;

      // Demo submit — no backend in a static portfolio site.
      console.log("[v0] Заявка отправлена:", {
        name: name,
        phone: form.phone.value,
        service: form.service.value,
        area: form.area.value,
      });

      form.reset();
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () {
          success.hidden = true;
        }, 6000);
      }
    });

    form.addEventListener("input", function (e) {
      if (e.target.name) setError(e.target.name, "");
    });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var duration = 1400;
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString("ru-RU");
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Intersection observers ---------- */
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var counted = false;
  var statsSection = document.querySelector(".stats");
  if (statsSection) {
    var statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !counted) {
            counted = true;
            document.querySelectorAll(".stat-num").forEach(function (el) {
              if (reduceMotion) {
                el.textContent = parseInt(
                  el.getAttribute("data-count"),
                  10
                ).toLocaleString("ru-RU");
              } else {
                animateCount(el);
              }
            });
          }
        });
      },
      { threshold: 0.4 }
    );
    statObserver.observe(statsSection);
  }

  // Reveal on scroll
  var revealTargets = document.querySelectorAll(
    ".section-head, .method-grid, .service-card, .showcase-inner, .process-list li, .review, .lead-form, .contact-text"
  );
  if (reduceMotion) {
    revealTargets.forEach(function (el) {
      el.classList.add("visible");
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Footer year ---------- */
})();
