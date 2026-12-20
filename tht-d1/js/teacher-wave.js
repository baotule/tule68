(() => {
  'use strict';
  const mascot = document.querySelector('.d1-cat-wrap');
  const still = mascot?.querySelector('img');
  const hand = mascot?.querySelector('.d1-teacher-hand');
  if (!still || !hand || !window.matchMedia) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  let played = false;
  async function play() {
    if (played) return;
    played = true;
    try {
      if (still.decode) await still.decode();
    } catch {
      return; // Preserve the original image fallback on a decode error.
    }
    if (reduce.matches) return;
    hand.addEventListener('animationend', () => mascot.classList.remove('is-waving'), {once: true});
    mascot.classList.add('is-waving');
    setTimeout(() => mascot.classList.remove('is-waving'), 2500);
  }
  if (!('IntersectionObserver' in window)) return; // Static fallback.
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .35)) return;
    observer.disconnect();
    play();
  }, {threshold: .35});
  observer.observe(mascot);
})();
