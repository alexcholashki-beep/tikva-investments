(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");
  var hero = document.body;

  // Header background on scroll
  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav toggle
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  // Hero load-in choreography
  window.requestAnimationFrame(function () {
    document.body.classList.add("hero-loaded");
  });

  // Scroll-triggered reveals (skip the hero, which handles its own load-in)
  var revealTargets = document.querySelectorAll(
    ".capabilities [data-reveal], .approach [data-reveal], .why [data-reveal], .contact [data-reveal]"
  );

  if ("IntersectionObserver" in window && revealTargets.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Contact form — client-side mailto fallback until a real backend is wired up
  var form = document.querySelector("[data-contact-form]");
  var note = document.querySelector("[data-form-note]");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var company = form.company.value.trim();
      var message = form.message.value.trim();

      var subject = encodeURIComponent("New enquiry from " + name + (company ? " (" + company + ")" : ""));
      var body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Company: " + (company || "—") + "\n\n" +
        message
      );

      window.location.href = "mailto:hello@tikvainvestments.com?subject=" + subject + "&body=" + body;

      if (note) {
        note.textContent = "Opening your email client to send this — thanks for reaching out.";
      }
    });
  }
})();
