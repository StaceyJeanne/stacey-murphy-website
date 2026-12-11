const gallery = document.querySelector('.speaking-carousel');
const slides = Array.from(gallery.querySelectorAll('figure'));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const slideDuration = 2000;
let current = 0;
let timer;

gallery.classList.add('is-rotating');
for (const slide of slides) {
  slide.hidden = slide !== slides[0];
  slide.querySelector('img').loading = 'eager';
}

function advance() {
  slides[current].hidden = true;
  current = (current + 1) % slides.length;
  slides[current].hidden = false;
}

function updateRotation() {
  clearInterval(timer);
  if (!reducedMotion.matches && !document.hidden) timer = setInterval(advance, slideDuration);
}

reducedMotion.addEventListener('change', updateRotation);
document.addEventListener('visibilitychange', updateRotation);
updateRotation();
