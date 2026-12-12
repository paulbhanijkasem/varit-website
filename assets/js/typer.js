/* One-time typing line.
   Markup holds the final text, so the line reads correctly with scripting off and to screen readers.
   <span class="typer" data-words="first|second|final"><span class="visually-hidden">final</span><span class="typer-text" aria-hidden="true">final</span></span>
   It types each word, deletes it, and stops on the last one. Reduced motion: nothing moves. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  async function run(el) {
    var words = el.getAttribute('data-words').split('|').map(function (w) { return w.trim(); }).filter(Boolean);
    var text = el.querySelector('.typer-text');
    if (!words.length || !text) return;
    // Hold the line's height so nothing below jumps while it types
    var block = el.closest('p') || el;
    block.style.minHeight = block.offsetHeight + 'px';
    var caret = document.createElement('span');
    caret.className = 'typer-caret';
    caret.setAttribute('aria-hidden', 'true');
    el.appendChild(caret);
    text.textContent = '';
    await wait(500);
    for (var w = 0; w < words.length; w++) {
      for (var i = 1; i <= words[w].length; i++) { text.textContent = words[w].slice(0, i); await wait(55); }
      if (w === words.length - 1) break;
      await wait(1000);
      while (text.textContent.length) { text.textContent = text.textContent.slice(0, -1); await wait(28); }
      await wait(180);
    }
    caret.classList.add('typer-done');
    block.style.minHeight = '';
  }

  function start() {
    document.querySelectorAll('.typer[data-words]').forEach(function (el) {
      if (!('IntersectionObserver' in window)) { run(el); return; }
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); run(el); }
      }, { threshold: 0.6 });
      io.observe(el);
    });
  }
  // Wait for the web fonts so the reserved height matches the final line
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
