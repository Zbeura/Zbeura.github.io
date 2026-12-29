(function () {
  'use strict';

  var STORAGE_KEY = 'zbeura.lang';
  var SUPPORTED = ['ro', 'en'];
  var DEFAULT = 'ro';

  function getSaved() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(v) >= 0 ? v : null;
    } catch (e) { return null; }
  }
  function save(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) < 0) lang = DEFAULT;
    document.documentElement.setAttribute('lang', lang);
    var attr = 'data-' + lang;
    var nodes = document.querySelectorAll('[data-ro],[data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var val = nodes[i].getAttribute(attr);
      if (val !== null) nodes[i].textContent = val;
    }
    var titleAttr = document.documentElement.getAttribute('data-title-' + lang);
    if (titleAttr) document.title = titleAttr + ' · ZbeuraOS';
    var btns = document.querySelectorAll('.lang-toggle button[data-lang]');
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle('active', btns[j].getAttribute('data-lang') === lang);
      btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    save(lang);
  }

  function init() {
    var lang = getSaved();
    if (!lang) {
      var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
      lang = nav.indexOf('ro') === 0 ? 'ro' : (nav.indexOf('en') === 0 ? 'en' : DEFAULT);
    }
    applyLang(lang);

    var btns = document.querySelectorAll('.lang-toggle button[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        applyLang(e.currentTarget.getAttribute('data-lang'));
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
