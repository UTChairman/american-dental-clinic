/* ============================================================
   American Dental Clinic — Shared JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     Utility: Run after DOM is ready
  ---------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initScrollReveal();
    initActiveNavLink();
    initContactForm();
  });

  /* ----------------------------------------------------------
     Navigation: scroll shadow + hamburger
  ---------------------------------------------------------- */
  function initNav() {
    var nav      = document.querySelector('.nav');
    var hamburger = document.querySelector('.nav__hamburger');
    var mobileMenu = document.querySelector('.nav__mobile');

    if (!nav) return;

    // Add scroll shadow
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        nav.classList.add('nav--scrolled');
      } else {
        nav.classList.remove('nav--scrolled');
      }
    }, { passive: true });

    // Hamburger toggle
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function () {
        var isOpen = hamburger.classList.toggle('is-open');
        mobileMenu.classList.toggle('is-open', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      // Close on link click
      mobileMenu.querySelectorAll('.nav__mobile-link').forEach(function (link) {
        link.addEventListener('click', function () {
          hamburger.classList.remove('is-open');
          mobileMenu.classList.remove('is-open');
          hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });

      // Close on outside click
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !mobileMenu.contains(e.target)) {
          hamburger.classList.remove('is-open');
          mobileMenu.classList.remove('is-open');
          hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    }
  }

  /* ----------------------------------------------------------
     Active Nav Link: highlight current page
  ---------------------------------------------------------- */
  function initActiveNavLink() {
    var currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // Desktop links
    document.querySelectorAll('.nav__link').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('nav__link--active');
      }
    });

    // Mobile links
    document.querySelectorAll('.nav__mobile-link').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('nav__mobile-link--active');
      }
    });
  }

  /* ----------------------------------------------------------
     Scroll Reveal: Intersection Observer
  ---------------------------------------------------------- */
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ----------------------------------------------------------
     Contact Form: Validation
  ---------------------------------------------------------- */
  function initContactForm() {
    var form = document.querySelector('.js-contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = validateForm(form);
      if (valid) {
        showSuccess(form);
      }
    });

    // Live validation: clear error on input
    form.querySelectorAll('.form-control').forEach(function (field) {
      field.addEventListener('input', function () {
        clearError(field);
      });
      field.addEventListener('blur', function () {
        if (field.hasAttribute('required') && !field.value.trim()) {
          showError(field, 'This field is required.');
        }
      });
    });
  }

  function validateForm(form) {
    var valid = true;

    // Name
    var name = form.querySelector('#contact-name');
    if (name && !name.value.trim()) {
      showError(name, 'Please enter your full name.');
      valid = false;
    }

    // Email
    var email = form.querySelector('#contact-email');
    if (email) {
      if (!email.value.trim()) {
        showError(email, 'Please enter your email address.');
        valid = false;
      } else if (!isValidEmail(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        valid = false;
      }
    }

    return valid;
  }

  function showError(field, message) {
    field.classList.add('is-error');
    var errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
    }
  }

  function clearError(field) {
    field.classList.remove('is-error');
    var errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.classList.remove('is-visible');
    }
  }

  function showSuccess(form) {
    form.querySelectorAll('.form-control').forEach(function (el) { el.value = ''; });
    var successEl = form.querySelector('.form-success');
    if (successEl) {
      successEl.classList.add('is-visible');
      successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(function () {
        successEl.classList.remove('is-visible');
      }, 6000);
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

})();
