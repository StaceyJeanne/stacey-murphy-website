const gallery = document.querySelector('.speaking-carousel');

const hoverMotion = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
let hoverFrame = 0;
let speed = 0;
let lastFrame = 0;

function stopHoverScroll() {
  cancelAnimationFrame(hoverFrame);
  hoverFrame = 0;
  lastFrame = 0;
  gallery.classList.remove('is-hover-scrolling');
}

function scrollOnHover(time) {
  const elapsed = lastFrame ? Math.min(time - lastFrame, 32) : 16;
  lastFrame = time;
  gallery.scrollLeft += speed * elapsed;
  const atEdge = speed < 0
    ? gallery.scrollLeft <= 0
    : gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 1;
  if (atEdge) {
    stopHoverScroll();
    return;
  }
  hoverFrame = requestAnimationFrame(scrollOnHover);
}

gallery.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || !hoverMotion.matches) return;
  const bounds = gallery.getBoundingClientRect();
  const position = (event.clientX - bounds.left) / bounds.width;
  const offset = position < .25 ? position - .25 : Math.max(0, position - .75);
  if (!offset) {
    stopHoverScroll();
    return;
  }
  speed = Math.sign(offset) * (.12 + Math.abs(offset) * 1.8);
  if (!hoverFrame) {
    gallery.classList.add('is-hover-scrolling');
    hoverFrame = requestAnimationFrame(scrollOnHover);
  }
});

gallery.addEventListener('pointerleave', stopHoverScroll);
gallery.addEventListener('pointercancel', stopHoverScroll);
hoverMotion.addEventListener('change', stopHoverScroll);
