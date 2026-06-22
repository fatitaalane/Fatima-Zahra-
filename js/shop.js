/* ══════════════════════════════════════════
   HOPE by Fatima — Shop Filter Logic
══════════════════════════════════════════ */

(() => {
  'use strict';

  const filterBtns = document.querySelectorAll('.filter-btn');
  const products   = document.querySelectorAll('#shop-grid .product-card');
  const countEl    = document.querySelector('.shop-toolbar__count');

  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active state
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      let visible = 0;
      products.forEach((card) => {
        const collections = card.dataset.collection || '';
        const show = filter === 'all' || collections.includes(filter);
        card.style.display = show ? '' : 'none';
        if (show) {
          visible++;
          // Re-trigger reveal animation
          card.classList.remove('is-visible');
          requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('is-visible'), 50);
          });
        }
      });

      if (countEl) {
        countEl.textContent = `${visible} Piece${visible !== 1 ? 's' : ''}`;
      }
    });
  });

  // Mark all visible on init
  products.forEach((card) => {
    card.style.display = '';
  });
})();
