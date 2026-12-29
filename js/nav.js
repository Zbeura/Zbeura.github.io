(function () {
  'use strict';
  var nav = document.querySelector('.nav');
  var btn = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');
  if (!nav || !btn || !links) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!nav.classList.contains('is-open'));
  });

  // Close when a link is clicked
  var anchors = links.querySelectorAll('a');
  for (var i = 0; i < anchors.length; i++) {
    anchors[i].addEventListener('click', function () { setOpen(false); });
  }

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!nav.classList.contains('is-open')) return;
    if (nav.contains(e.target)) return;
    setOpen(false);
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false);
  });

  // Close on resize to desktop
  var mq = window.matchMedia('(min-width: 861px)');
  mq.addEventListener('change', function (e) { if (e.matches) setOpen(false); });
})();
