/* ══════════════════════════════════════════
   HOPE by Fatima — Product Page Logic
══════════════════════════════════════════ */

(() => {
  'use strict';

  /* ── Size Selection ────────────────────── */
  const sizeOptions = document.querySelectorAll('.size-option:not(.is-unavailable)');

  sizeOptions.forEach((btn) => {
    btn.addEventListener('click', function () {
      sizeOptions.forEach((b) => b.classList.remove('is-selected'));
      this.classList.add('is-selected');

      // Update aria
      sizeOptions.forEach((b) => {
        b.setAttribute(
          'aria-label',
          b.getAttribute('aria-label').replace(', currently selected', '')
        );
      });
      this.setAttribute('aria-label', this.getAttribute('aria-label') + ', currently selected');
    });
  });

  /* ── Accordion ─────────────────────────── */
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    const content = item.querySelector('.accordion-content');

    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all
      accordionItems.forEach((i) => {
        i.classList.remove('is-open');
        i.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── Gallery Thumbnails ─────────────────── */
  const thumbs = document.querySelectorAll('.product-gallery__thumb');
  const mainGallery = document.getElementById('gallery-main');

  const galleryColors = [
    'linear-gradient(160deg, #343D5E, #6E256A)',
    'linear-gradient(160deg, #6E256A, #E0B7D6)',
    'linear-gradient(160deg, #E0B7D6, #F2AB91)',
  ];

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach((t) => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
      if (mainGallery) {
        mainGallery.style.background = galleryColors[i] || galleryColors[0];
      }
    });
  });

  /* ── Add to Cart ───────────────────────── */
  const addToCartBtn = document.querySelector('.product-actions .btn--primary');

  addToCartBtn?.addEventListener('click', () => {
    const selectedSize = document.querySelector('.size-option.is-selected');
    if (!selectedSize) {
      const sizeSelector = document.querySelector('.size-selector');
      sizeSelector?.scrollIntoView({ behavior: 'smooth' });
      sizeSelector?.classList.add('is-error');
      setTimeout(() => sizeSelector?.classList.remove('is-error'), 1800);
      return;
    }

    // Update cart count (demo)
    const current = parseInt(sessionStorage.getItem('hope_cart_count') || '0', 10);
    const next = current + 1;
    sessionStorage.setItem('hope_cart_count', next);

    const badge = document.querySelector('.cart-count');
    if (badge) {
      badge.textContent = next;
      badge.classList.add('is-visible');
    }

    const original = addToCartBtn.textContent;
    addToCartBtn.textContent = 'Added to Bag ♓︎';
    addToCartBtn.disabled = true;
    setTimeout(() => {
      addToCartBtn.textContent = original;
      addToCartBtn.disabled = false;
    }, 2200);
  });

})();
