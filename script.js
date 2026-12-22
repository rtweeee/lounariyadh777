/* =========================================================
   دهانات الرياض — التفاعلات
   ========================================================= */
(function () {
  'use strict';

  /* الموبايل: الموقع مخفي والتحويل للاهات يتم من head — لا نكمل هنا */
  if (document.documentElement.classList.contains('is-mobile')) return;

  var header  = document.getElementById('siteHeader');
  var nav     = document.getElementById('mainNav');
  var toggle  = document.getElementById('navToggle');
  var yearEl  = document.getElementById('year');

  /* ---------- السنة الحالية ---------- */
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- ظل الهيدر عند التمرير ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- قائمة الموبايل ---------- */
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  /* ---------- ظهور الأقسام عند التمرير ---------- */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
})();
