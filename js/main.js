/* ══════════════════════════════════════════
   HOPE by Fatima — Main JavaScript
══════════════════════════════════════════ */

(() => {
  'use strict';

  /* ── Reveal on Scroll ──────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ── Header State ──────────────────────── */
  const header = document.getElementById('site-header');
  const hero = document.querySelector('.hero');

  const updateHeader = () => {
    const scrolled = window.scrollY > 20;
    header?.classList.toggle('is-scrolled', scrolled);

    if (hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      header?.classList.toggle('is-hero', heroBottom > 80 && !scrolled);
    }
  };

  if (header) {
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  /* ── Mobile Menu ───────────────────────── */
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const menuClose  = document.querySelector('.mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');

  const openMenu = () => {
    mobileMenu?.classList.add('is-open');
    mobileMenu?.setAttribute('aria-hidden', 'false');
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu?.classList.remove('is-open');
    mobileMenu?.setAttribute('aria-hidden', 'true');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuToggle?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // Close on outside tap
  mobileMenu?.addEventListener('click', (e) => {
    if (e.target === mobileMenu) closeMenu();
  });

  /* ── Wishlist Toggle ───────────────────── */
  document.querySelectorAll('.btn--wishlist').forEach((btn) => {
    btn.addEventListener('click', function () {
      const isActive = this.classList.toggle('is-active');
      this.setAttribute(
        'aria-label',
        isActive
          ? this.getAttribute('aria-label').replace('Add', 'Remove')
          : this.getAttribute('aria-label').replace('Remove', 'Add')
      );
    });
  });

  /* ── Newsletter Form ───────────────────── */
  const newsletterForms = document.querySelectorAll('.newsletter-form');

  newsletterForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]')?.value.trim();
      if (!email) return;

      // Replace with your Klaviyo / Mailchimp endpoint
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Thank you ♓︎';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        form.reset();
      }, 4000);
    });
  });

  /* ── Cart Count ────────────────────────── */
  const updateCartUI = (count) => {
    const badge = document.querySelector('.cart-count');
    if (!badge) return;
    badge.textContent = count > 0 ? count : '';
    badge.classList.toggle('is-visible', count > 0);
    document.querySelector('.cart-icon')?.setAttribute(
      'aria-label',
      `Shopping bag (${count} item${count !== 1 ? 's' : ''})`
    );
  };

  // Read from sessionStorage for demo
  const storedCount = parseInt(sessionStorage.getItem('hope_cart_count') || '0', 10);
  updateCartUI(storedCount);

  /* ── Smooth anchor scrolling ───────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Lazy loading images ───────────────── */
  if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[data-src]').forEach((img) => {
      img.src = img.dataset.src;
    });
  }

})();
