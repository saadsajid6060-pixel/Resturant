/* Spice Garden Restaurant - script.js */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");

  /* 1. Sticky header background after scrolling */
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 60);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 2. Mobile hamburger menu */
  function closeMenu() {
    navLinks.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  toggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeMenu();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) closeMenu();
  });

  /* 3. Highlight the section currently on screen */
  var sections = document.querySelectorAll("main section[id]");
  var links = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navObserver.observe(s); });

    /* 4. Gentle reveal on scroll */
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }

  /* 5. If a photo is missing, hide it so the green frame shows instead */
  document.querySelectorAll(".photo img").forEach(function (img) {
    img.addEventListener("error", function () { img.style.display = "none"; });
  });

  /* 6. Reservation form validation */
  var form = document.getElementById("booking-form");
  var success = document.getElementById("form-success");

  var rules = {
    name: function (v) {
      if (v.length < 3) return "Please enter your full name (at least 3 letters).";
      return "";
    },
    email: function (v) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please enter a valid email address.";
      return "";
    },
    phone: function (v) {
      var digits = v.replace(/[\s\-()+]/g, "");
      if (!/^\d{10,13}$/.test(digits)) return "Please enter a valid phone number, for example +92 300 1234567.";
      return "";
    },
    message: function (v) {
      if (v.length < 10) return "Please write a short message (at least 10 characters).";
      return "";
    }
  };

  function validateField(name) {
    var input = form.elements[name];
    var message = rules[name](input.value.trim());
    var wrapper = input.closest(".field");
    document.getElementById(name + "-error").textContent = message;
    wrapper.classList.toggle("invalid", message !== "");
    return message === "";
  }

  Object.keys(rules).forEach(function (name) {
    form.elements[name].addEventListener("blur", function () { validateField(name); });
    form.elements[name].addEventListener("input", function () {
      if (form.elements[name].closest(".field").classList.contains("invalid")) validateField(name);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    success.hidden = true;

    var allValid = true;
    Object.keys(rules).forEach(function (name) {
      if (!validateField(name)) allValid = false;
    });

    if (!allValid) {
      var firstInvalid = form.querySelector(".invalid input, .invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var firstName = form.elements.name.value.trim().split(" ")[0];
    success.textContent = "Thank you, " + firstName + "! Your reservation request has been received. We will contact you shortly to confirm your table.";
    success.hidden = false;
    form.reset();
  });

  /* 7. Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();
});