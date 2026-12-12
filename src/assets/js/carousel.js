const ADVANCE_INTERVAL_MS = 2800;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function slideCenter(slide) {
  return slide.offsetLeft + slide.offsetWidth / 2;
}

function indexOfCenteredSlide(track, slides) {
  const trackCenter = track.scrollLeft + track.clientWidth / 2;
  const distances = slides.map((slide) => Math.abs(slideCenter(slide) - trackCenter));
  return distances.indexOf(Math.min(...distances));
}

function scrollToSlide(track, slide) {
  track.scrollTo({ left: slideCenter(slide) - track.clientWidth / 2, behavior: "smooth" });
}

function autoAdvance(track) {
  const slides = [...track.children];
  let timerId = null;

  const advance = () => {
    const next = (indexOfCenteredSlide(track, slides) + 1) % slides.length;
    scrollToSlide(track, slides[next]);
  };

  const start = () => {
    if (timerId === null && !prefersReducedMotion.matches) {
      timerId = setInterval(advance, ADVANCE_INTERVAL_MS);
    }
  };

  const stop = () => {
    clearInterval(timerId);
    timerId = null;
  };

  track.addEventListener("pointerenter", stop);
  track.addEventListener("pointerleave", start);
  track.addEventListener("pointerdown", stop);
  track.addEventListener("focusin", stop);

  new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(track);
}

document.querySelectorAll("[data-carousel]").forEach(autoAdvance);
