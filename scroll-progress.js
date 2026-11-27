const progressBar = document.getElementById('scrollProgress');
const scrollRoot = document.scrollingElement || document.documentElement;

function updateScrollProgress() {
  const scrollRange = scrollRoot.scrollHeight - scrollRoot.clientHeight;
  const fraction = scrollRange > 0 ? scrollRoot.scrollTop / scrollRange : 0;
  progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, fraction))})`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
window.addEventListener('pageshow', updateScrollProgress);

if ('ResizeObserver' in window) {
  const layoutObserver = new ResizeObserver(updateScrollProgress);
  layoutObserver.observe(document.body);
}

updateScrollProgress();
