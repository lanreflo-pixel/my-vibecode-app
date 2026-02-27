/**
 * Pangea Global Investments — Shared JS
 * Handles: scroll animations, nav behavior, smooth scroll, mobile menu
 */

(function () {
  'use strict';

  /* ============================================================
     1. INTERSECTION OBSERVER — fade-up animations
     ============================================================ */
  function initFadeUp() {
    var elements = document.querySelectorAll('.fade-up, .fade-in');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     2. STATS BAR — delayed fade-in on load
     ============================================================ */
  function initStatsBar() {
    var statsBar = document.querySelector('.stats-bar');
    if (!statsBar) return;

    setTimeout(function () {
      statsBar.classList.add('visible');
    }, 600);
  }

  /* ============================================================
     3. NAVIGATION — shadow + bg on scroll
     ============================================================ */
  function initNav() {
    var nav = document.querySelector('.nav');
    if (!nav) return;

    var isLight = nav.classList.contains('nav-light');

    function updateNav() {
      var scrollY = window.scrollY || window.pageYOffset;
      if (scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
        if (isLight) {
          // keep light style on light nav even when not scrolled
        }
      }
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  /* ============================================================
     4. SMOOTH SCROLL — anchor links
     ============================================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        var navHeight = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '72'
        );
        var top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });

        // close mobile menu if open
        var mobileMenu = document.getElementById('mobileMenu');
        var toggle = document.querySelector('.nav-mobile-toggle');
        if (mobileMenu && mobileMenu.classList.contains('open')) {
          mobileMenu.classList.remove('open');
          if (toggle) toggle.classList.remove('open');
        }
      });
    });
  }

  /* ============================================================
     5. MOBILE MENU TOGGLE
     ============================================================ */
  function initMobileMenu() {
    var toggle = document.querySelector('.nav-mobile-toggle');
    var menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (
        menu.classList.contains('open') &&
        !menu.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ============================================================
     6. ACTIVE NAV LINK — highlight current page
     ============================================================ */
  function initActiveNavLink() {
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    initFadeUp();
    initStatsBar();
    initNav();
    initSmoothScroll();
    initMobileMenu();
    initActiveNavLink();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
