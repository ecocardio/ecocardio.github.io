/* تصفية الدورات محليًا، دون مكتبات أو خدمات خارجية. */
(() => {
  'use strict';
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.course-card[data-category]'));
  const count = document.querySelector('#course-count');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!buttons.length || !count) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const filter = button.dataset.filter;
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      let visibleCount = 0;
      cards.forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
        if (!card.hidden) {
          card.classList.add('in');
          if (!reducedMotion && card.animate) {
            card.getAnimations().forEach((animation) => animation.cancel());
            card.animate(
              [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
              { duration: 430, delay: visibleCount * 28, easing: 'cubic-bezier(.22,1,.36,1)' }
            );
          }
          visibleCount += 1;
        }
      });
      count.textContent = `عدد الدورات: ${visibleCount}`;
    });
  });
})();
