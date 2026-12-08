(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const plot = document.querySelector('#approach .approach-plot');
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    plot.classList.add('is-revealing');
    observer.disconnect();
  }, { threshold: 0.15 });
  observer.observe(plot);
})();
