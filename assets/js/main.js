/* Bankar Security Force - main.js. Built by IdeaClicks® */
(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('site-nav');
  if (!header || !btn || !nav) return;

  function closeMenu() {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Header shadow once the page scrolls
  var ticking = false;
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  // Highlight the nav link of the section in view
  if ('IntersectionObserver' in window) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || !links[en.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
        links[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

/* Gallery: arrows + lightbox */
(function () {
  'use strict';
  var vp = document.querySelector('.gal-viewport');
  var dlg = document.getElementById('gal-lightbox');
  if (!vp || !dlg || !dlg.showModal) return;
  var big = dlg.querySelector('img');
  var cap = dlg.querySelector('figcaption');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelector('.gal-nav').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-dir]');
    if (!b) return;
    vp.scrollBy({ left: Number(b.dataset.dir) * vp.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
  });

  vp.addEventListener('click', function (e) {
    var item = e.target.closest('.gal-item');
    if (!item) return;
    var img = item.querySelector('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    cap.textContent = img.alt;
    dlg.showModal();
  });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.closest('.gal-close')) dlg.close();
  });
  dlg.addEventListener('close', function () { big.removeAttribute('src'); });
})();