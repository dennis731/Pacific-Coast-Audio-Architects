/* ============================================================
   Pacific Coast Audio Architects — JavaScript
   ============================================================ */

(function () {
  'use strict';

  // --- Mobile Navigation Toggle ---
  var toggle = document.getElementById('mobileToggle');
  var nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });

    // Close mobile nav when a link is clicked
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Active nav link highlighting ---
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  var navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Contact form handling ---
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // ponytail: client-side only; backend form handler not yet wired.
      // Replace with actual endpoint or Formspree/Netlify Forms integration.
      setTimeout(function () {
        btn.textContent = 'Message Sent — Thank You!';
        btn.style.background = 'var(--color-success)';
        btn.style.borderColor = 'var(--color-success)';
        contactForm.reset();

        setTimeout(function () {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.borderColor = '';
          btn.disabled = false;
        }, 4000);
      }, 1000);
    });
  }

  // --- Checklist persistence ---
  var checkboxes = document.querySelectorAll('.guide-checklist input[type="checkbox"]');
  checkboxes.forEach(function (cb, i) {
    var key = 'wedding-checklist-' + i;
    // Load saved state
    if (localStorage.getItem(key) === 'true') {
      cb.checked = true;
    }
    // Save on change
    cb.addEventListener('change', function () {
      localStorage.setItem(key, cb.checked);
    });
  });

})();