/* ============================================================
   ABEIGH-TECH — shared site behaviour
   Vanilla JS: nav, scroll reveal, hero slider, tabs, counters,
   ROI calculator, FAQ, testimonials, WhatsApp form.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 1. Navbar ---------- */
  var nav = $('#nav');
  function onScrollNav() {
    if (!nav) return;
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }

  var burger = $('#navBurger');
  var mobile = $('#navMobile');
  function closeMobile() {
    if (!burger || !mobile) return;
    burger.classList.remove('open');
    mobile.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  function toggleMobile() {
    if (!burger || !mobile) return;
    var open = burger.classList.toggle('open');
    mobile.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (burger) burger.addEventListener('click', toggleMobile);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMobile(); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 900) closeMobile(); });

  /* data-scroll buttons → smooth scroll to section id */
  $$('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () {
      closeMobile();
      var el = document.getElementById(this.getAttribute('data-scroll'));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- 2. Scroll reveal ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -70px 0px', threshold: 0.04 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- 3. Animated stat counters ---------- */
  function initCounters() {
    var els = $$('[data-count]');
    if (!els.length) return;
    function run(el) {
      var target = el.getAttribute('data-count');
      var suffix = el.getAttribute('data-suffix') || '';
      // Non-numeric values (like "24/7", "100%") render as-is
      if (!/^\d+$/.test(target)) {
        el.textContent = target + suffix;
        return;
      }
      var n = parseInt(target, 10);
      var dur = 1400;
      var t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(n * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. Hero slider ---------- */
  function initHero() {
    var slides = $$('.hero-slide');
    var dots = $$('.hero-dot');
    if (slides.length < 2) return;
    var idx = 0;
    var timer = null;
    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === idx); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === idx); });
    }
    function auto() {
      clearInterval(timer);
      timer = setInterval(function () { show(idx + 1); }, 6000);
    }
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { show(k); auto(); });
    });
    show(0);
    auto();
  }

  /* ---------- 5. Tabs (systems page) ---------- */
  function initTabs() {
    $$('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.getAttribute('data-tab');
        $$('.tab-btn').forEach(function (b) { b.classList.toggle('on', b === btn); });
        $$('.tab-panel').forEach(function (p) { p.classList.toggle('on', p.id === id); });
        // Re-observe reveals inside newly shown panel
        $$('.tab-panel.on .reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
      });
    });
  }

  /* ---------- 6. FAQ accordion ---------- */
  function initFaq() {
    $$('.faq-item').forEach(function (item) {
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      if (!q || !a) return;
      q.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        // close all
        $$('.faq-item.open').forEach(function (o) {
          o.classList.remove('open');
          o.querySelector('.faq-a').style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('open');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });
  }

  /* ---------- 7. ROI calculator ---------- */
  function initRoi() {
    var btn = $('#roiBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var spend = parseFloat($('#dieselSpend').value) || 0;
      var years = parseFloat($('#yearsSpend').value) || 0;
      var out = $('#roiOut');
      if (spend <= 0 || years <= 0) {
        out.classList.remove('show');
        return;
      }
      var total = spend * 365 * years;
      var fmt = '₦' + Math.round(total).toLocaleString('en-NG');
      $('#roiDiesel').textContent = fmt;
      out.classList.add('show');
    });
  }

  /* ---------- 8. Testimonials slider ---------- */
  function initTests() {
    var track = $('#testTrack');
    var dots = $$('.test-dot');
    if (!track || !dots.length) return;
    var idx = 0;
    var timer = null;
    function go(i) {
      idx = (i + dots.length) % dots.length;
      track.style.transform = 'translateX(-' + (idx * 100) + '%)';
      dots.forEach(function (d, k) { d.classList.toggle('on', k === idx); });
    }
    function auto() {
      clearInterval(timer);
      timer = setInterval(function () { go(idx + 1); }, 6500);
    }
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { go(k); auto(); });
    });
    auto();
  }

  /* ---------- 9. Works gallery arrows ---------- */
  function initWorks() {
    var rail = $('#worksRail');
    var prev = $('#worksPrev');
    var next = $('#worksNext');
    if (!rail || !prev || !next) return;
    var step = function () {
      var card = rail.querySelector('.work-card');
      return card ? card.getBoundingClientRect().width + 18 : 380;
    };
    prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
  }

  /* ---------- 10. WhatsApp contact form ---------- */
  function initForm() {
    var form = $('#waForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#fName').value.trim();
      var phone = $('#fPhone').value.trim();
      var location = $('#fLocation').value.trim();
      var service = $('#fService').value;
      var message = $('#fMessage').value.trim();
      var text =
        'Hello Abeigh-Tech, I am ' + name + '.' +
        '\n\n*Phone:* ' + phone +
        '\n*Location:* ' + location +
        '\n*Service Needed:* ' + service +
        '\n*Details:* ' + message;
      window.open('https://wa.me/2349155927815?text=' + encodeURIComponent(text), '_blank');
    });
  }

  /* ---------- 11. Footer year ---------- */
  function year() {
    $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  /* ---------- boot ---------- */
  function init() {
    onScrollNav();
    wireButtons();
    initReveal();
    initCounters();
    initHero();
    initTabs();
    initFaq();
    initRoi();
    initTests();
    initWorks();
    initForm();
    year();
    window.addEventListener('scroll', onScrollNav, { passive: true });
  }

  function wireButtons() {
    var brand = $('#navBrand');
    if (brand) brand.addEventListener('click', function (e) {
      // Let normal <a href> work for cross-page; only intercept same-page
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
