/* Arhan Traveller & Taxi — scroll animations.
 * Any element with class "rv" fades up when it scrolls into view.
 * Add data-d="1".."4" for a small stagger delay. Safe to delete this file:
 * the page still works, just without the animations. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anim');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  function scan() {
    document.querySelectorAll('.rv:not([data-in]):not([data-watch])').forEach(function (el) {
      el.setAttribute('data-watch', ''); io.observe(el);
    });
  }
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
})();
