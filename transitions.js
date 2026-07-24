(function () {
  if (!document.documentElement.classList.contains('js-transitions')) return;

  var FADE_MS = 220;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isLeaving = false;

  function showPage() {
    document.body.classList.add('is-loaded');
  }

  if (prefersReducedMotion) {
    showPage();
  } else {
    requestAnimationFrame(function () {
      requestAnimationFrame(showPage);
    });
  }

  // Fires on every page load, including bfcache restores from the
  // browser's back/forward buttons — makes sure the page never gets
  // stuck invisible if it was frozen mid fade-out.
  window.addEventListener('pageshow', showPage);

  if (prefersReducedMotion) return;

  function isTransitionable(link) {
    if (!link) return false;
    if (link.target && link.target !== '_self') return false;
    if (link.hasAttribute('download')) return false;
    if (link.origin !== window.location.origin) return false;
    var href = link.getAttribute('href') || '';
    if (href.charAt(0) === '#') return false;
    if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return false;
    return true;
  }

  document.addEventListener('click', function (e) {
    if (isLeaving || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    var link = e.target.closest('a[href]');
    if (!isTransitionable(link)) return;
    if (link.href === window.location.href) return;

    e.preventDefault();
    isLeaving = true;
    document.body.classList.remove('is-loaded');
    window.setTimeout(function () {
      window.location.href = link.href;
    }, FADE_MS);
  });
})();
