(() => {
  const artwork = document.querySelector(".studio-art");
  const toggle = document.querySelector(".studio-motion-toggle");
  if (!artwork || !toggle || !window.matchMedia) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let userPaused = false;
  let inView = true;

  function updateMotion() {
    artwork.classList.toggle("is-animated", !reducedMotion.matches);
    artwork.classList.toggle("is-paused", userPaused || !inView || document.hidden);
    toggle.hidden = reducedMotion.matches;
    toggle.dataset.state = userPaused ? "paused" : "playing";
    const label = userPaused ? "Play animation" : "Pause animation";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
  }

  toggle.addEventListener("click", () => {
    userPaused = !userPaused;
    updateMotion();
  });
  reducedMotion.addEventListener("change", updateMotion);
  document.addEventListener("visibilitychange", updateMotion);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateMotion();
    });
    observer.observe(artwork);
  }
  updateMotion();
})();
