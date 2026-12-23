/* ============================================================
   MUHAMMAD SAIF PORTFOLIO — vanilla JavaScript, no dependencies.
   The contact form offers WhatsApp and Email (CONTACT_EMAIL) submit options.
   ============================================================ */
"use strict";

const CONTACT_EMAIL = "saififriendsforever@gmail.com";

// Mark JS as available so reveal animations can safely hide-then-show.
// Without JS, all content stays visible (progressive enhancement).
document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Mobile navigation ---------- */
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.getElementById("primary-nav");

function closeNav() {
  if (!navToggle || !primaryNav) return;
  primaryNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation menu");
}

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Close after choosing a destination, on Escape, or on outside click.
  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeNav();
      navToggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (
      primaryNav.classList.contains("is-open") &&
      !event.target.closest(".site-header")
    ) {
      closeNav();
    }
  });
}

/* ---------- Header state + back-to-top ---------- */
const header = document.querySelector(".site-header");
const backToTop = document.getElementById("back-to-top");
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle("is-scrolled", y > 12);
  if (backToTop) backToTop.classList.toggle("is-visible", y > 600);
  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true }
);
onScroll();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  });
}

/* ---------- Scrollspy: highlight the current section ---------- */
const navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    // A section counts as current when it crosses the upper-middle band.
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((section) => spy.observe(section));
}

/* ---------- Reveal on scroll ---------- */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => revealer.observe(item));
} else {
  // Reduced motion or very old browser: show everything immediately.
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* ---------- Contact form: WhatsApp OR Email (no backend) ----------
   Visitor chooses: "Send via WhatsApp" opens wa.me with a pre-filled
   message; "Send via Email" opens their email app (mailto) with
   subject/body pre-filled. Both validate first. */
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const WHATSAPP_NUMBER = "923196947987";

function setStatus(message, isError) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.classList.toggle("is-error", Boolean(isError));
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const channel = (event.submitter && event.submitter.value) || "whatsapp";

    const name = form.elements.name;
    const email = form.elements.email;
    const service = form.elements.service;
    const subject = form.elements.subject;
    const message = form.elements.message;
    const fields = [name, email, subject, message];

    fields.forEach((field) => {
      field.removeAttribute("aria-invalid");
      const err = document.getElementById(field.getAttribute("aria-describedby"));
      if (err) err.hidden = true;
    });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalid = fields.filter((field) => {
      if (!field.value.trim()) return true;
      if (field === email && !emailPattern.test(field.value.trim())) return true;
      return false;
    });

    if (invalid.length) {
      invalid.forEach((field) => {
        field.setAttribute("aria-invalid", "true");
        const err = document.getElementById(field.getAttribute("aria-describedby"));
        if (err) err.hidden = false;
      });
      setStatus("Please complete the highlighted fields with valid details.", true);
      invalid[0].focus();
      return;
    }

    const lines = [
      `Name: ${name.value.trim()}`,
      `Email: ${email.value.trim()}`,
      `Service: ${service ? service.value : ""}`,
      `Subject: ${subject.value.trim()}`,
      "",
      message.value.trim(),
    ];

    if (channel === "email") {
      const mailto =
        `mailto:${CONTACT_EMAIL}` +
        `?subject=${encodeURIComponent(subject.value.trim())}` +
        `&body=${encodeURIComponent(lines.join("\n"))}`;
      setStatus("Opening your email app with your message ready to send…", false);
      window.location.href = mailto;
    } else {
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      setStatus("Opening WhatsApp with your message ready to send…", false);
      window.open(url, "_blank", "noopener");
    }
  });

  form.addEventListener("input", (event) => {
    event.target.removeAttribute("aria-invalid");
    const errId = event.target.getAttribute && event.target.getAttribute("aria-describedby");
    const err = errId && document.getElementById(errId);
    if (err) err.hidden = true;
    setStatus("", false);
  });
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------- Dark mode toggle (persisted; initial theme set inline in <head>) ---------- */
(function () {
  var toggles = document.querySelectorAll(".theme-toggle");
  if (!toggles.length) return;
  function sync() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    toggles.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0b1220" : "#123a6d");
  }
  toggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      sync();
    });
  });
  sync();
})();
