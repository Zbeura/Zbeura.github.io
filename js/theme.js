(function () {
  'use strict';
  var KEY = 'zbeura.theme';
  function apply(t) {
    document.documentElement.classList.toggle('dark', t === 'dark');
    try { localStorage.setItem(KEY, t); } catch (e) {}
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
  }
  function current() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  function init() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', current() === 'dark' ? 'true' : 'false');
    btn.addEventListener('click', function () {
      apply(current() === 'dark' ? 'light' : 'dark');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
