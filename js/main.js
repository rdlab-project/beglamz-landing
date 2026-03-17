/**
 * BeGlamz Salon & Reflexology — Main JavaScript
 * ─────────────────────────────────────────────
 * Features:
 *  1. Sticky header shadow on scroll
 *  2. Mobile nav toggle (hamburger)
 *  3. Close nav on nav-link click (mobile)
 *  4. Active nav-link highlighting based on scroll position
 *  5. Dynamic footer year
 *  6. WhatsApp FAB entrance animation
 *  7. Smooth scroll fallback (for browsers without CSS scroll-behavior)
 */

(function () {
  'use strict';

  /* ── DOM References ── */
  const header    = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu   = document.getElementById('nav-menu');
  const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');
  const footerYear = document.getElementById('footer-year');
  const whatsappFab = document.getElementById('whatsapp-fab');

  /* ═══════════════════════════════════════════════
     1. FOOTER YEAR — auto-update copyright year
  ═══════════════════════════════════════════════ */
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ═══════════════════════════════════════════════
     2. STICKY HEADER — add shadow when scrolled
  ═══════════════════════════════════════════════ */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
    updateActiveLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ═══════════════════════════════════════════════
     3. MOBILE NAV TOGGLE
  ═══════════════════════════════════════════════ */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
      );
    });

    /* Close nav when a nav link is clicked (mobile) */
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Buka menu navigasi');
      });
    });

    /* Close nav when clicking outside (mobile) */
    document.addEventListener('click', function (e) {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Buka menu navigasi');
      }
    });
  }

  /* ═══════════════════════════════════════════════
     4. ACTIVE NAV LINK — highlight current section
  ═══════════════════════════════════════════════ */
  const sections = Array.from(
    document.querySelectorAll('section[id], div[id]')
  ).filter(function (el) {
    return document.querySelector('.nav-link[href="#' + el.id + '"]');
  });

  function updateActiveLink() {
    const scrollY = window.scrollY;
    const navHeight = header ? header.offsetHeight : 64;

    let currentSection = null;

    sections.forEach(function (section) {
      const top = section.offsetTop - navHeight - 40;
      if (scrollY >= top) {
        currentSection = section;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('is-active');
      if (currentSection && link.getAttribute('href') === '#' + currentSection.id) {
        link.classList.add('is-active');
      }
    });
  }

  /* ═══════════════════════════════════════════════
     5. WHATSAPP FAB — slide-in animation on load
  ═══════════════════════════════════════════════ */
  if (whatsappFab) {
    /* Initially hidden below viewport */
    whatsappFab.style.transform = 'translateY(80px)';
    whatsappFab.style.opacity = '0';
    whatsappFab.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease';

    /* Show after 1.5s */
    setTimeout(function () {
      whatsappFab.style.transform = '';
      whatsappFab.style.opacity = '';
    }, 1500);
  }

  /* ═══════════════════════════════════════════════
     6. SMOOTH SCROLL FALLBACK
     (for browsers that don't support CSS scroll-behavior)
  ═══════════════════════════════════════════════ */
  if (!CSS.supports('scroll-behavior', 'smooth')) {
    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        const targetId = link.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        const navHeight = header ? header.offsetHeight : 64;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ═══════════════════════════════════════════════
     7. INTERSECTION OBSERVER — subtle fade-in on scroll
     (respects prefers-reduced-motion)
  ═══════════════════════════════════════════════ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const animatableEls = document.querySelectorAll(
      '.service-card, .testimonial-card, .stat-card, .info-block, .instagram__placeholder'
    );

    /* Prepare elements */
    animatableEls.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatableEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ── Initial call on page load ── */
  onScroll();

})();
