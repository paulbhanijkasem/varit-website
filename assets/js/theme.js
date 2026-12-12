/* Light and dark themes.
   The page starts in the visitor's saved choice, or their system setting (set by the inline script in <head>).
   Clicking the toggle morphs the sun into a moon while the page cross-fades to the other theme. */
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  var meta = document.querySelector('meta[name="theme-color"]');
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function current() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1b1d26' : '#fbfaf7');
  }

  function switchTo(theme) {
    try { localStorage.setItem('theme', theme); } catch (e) {}
    if (reduce.matches) { apply(theme); return; }
    if (document.startViewTransition) {
      // The whole page cross-fades evenly; timing lives in the stylesheet
      document.startViewTransition(function () { apply(theme); });
      return;
    }
    root.classList.add('theme-fading');
    apply(theme);
    setTimeout(function () { root.classList.remove('theme-fading'); }, 500);
  }

  apply(current());
  btn.hidden = false;
  btn.addEventListener('click', function () { switchTo(current() === 'dark' ? 'light' : 'dark'); });

  // Follow the system setting until the visitor picks a theme themselves
  system.addEventListener('change', function (e) {
    var s = saved();
    if (s !== 'light' && s !== 'dark') apply(e.matches ? 'dark' : 'light');
  });
})();
