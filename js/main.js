/* ============================================================
   ABEIGH-TECH — HIGH-VOLTAGE ENGINE
   Vanilla JS. Preloader · custom cursor · sparks · particles ·
   split/scramble text · marquees · magnetic · tilt · drag rail ·
   live ROI · sliders · tabs · FAQ · WhatsApp form.
   ============================================================ */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE    = window.matchMedia('(pointer: fine)').matches;

  /* ============ 1. PRELOADER ============ */
  function initPreloader() {
    var pre = $('#preloader');
    if (!pre || REDUCED) { if (pre) pre.remove(); document.body.classList.add('loaded'); return; }
    var num = $('.pre-count b', pre) || $('.pre-count', pre);
    var bar = $('.pre-bar i', pre);
    var t0 = null, DUR = 1350;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / DUR, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var v = Math.round(eased * 100);
      if (num) num.textContent = v;
      if (bar) bar.style.width = v + '%';
      if (p < 1) requestAnimationFrame(step);
      else {
        setTimeout(function () {
          pre.classList.add('done');
          document.body.classList.add('loaded');
          setTimeout(function () { pre.remove(); }, 900);
        }, 220);
      }
    }
    requestAnimationFrame(step);
  }

  /* ============ 2. CUSTOM CURSOR + SPARKS ============ */
  function initCursor() {
    if (!FINE || REDUCED) return;
    var dot = document.createElement('div'); dot.className = 'cursor-dot';
    var ring = document.createElement('div'); ring.className = 'cursor-ring';
    ring.innerHTML = '<span class="cursor-label"></span>';
    document.body.appendChild(dot); document.body.appendChild(ring);
    document.body.classList.add('cursor-on');

    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    var label = $('.cursor-label', ring);

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + (mx - 3.5) + 'px,' + (my - 3.5) + 'px)';
      var t = e.target;
      var drag = t.closest && t.closest('[data-cursor]');
      var inter = t.closest && t.closest('a,button,input,select,textarea,label,.work-card');
      document.body.classList.toggle('cur-drag', !!drag);
      document.body.classList.toggle('cur-hover', !!inter && !drag);
      if (drag) label.textContent = drag.getAttribute('data-cursor') || 'DRAG';
      ring.classList.toggle('has-label', !!drag);
    }, { passive: true });

    document.addEventListener('mouseleave', function () { document.body.classList.add('cur-hide'); });
    document.addEventListener('mouseenter', function () { document.body.classList.remove('cur-hide'); });

    (function follow() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      var half = ring.offsetWidth / 2;
      ring.style.transform = 'translate(' + (rx - half) + 'px,' + (ry - half) + 'px)';
      requestAnimationFrame(follow);
    })();

    /* click sparks */
    document.addEventListener('pointerdown', function (e) {
      for (var i = 0; i < 9; i++) {
        var s = document.createElement('i');
        s.className = 'spark' + (i % 3 === 0 ? ' w' : '');
        var a = (Math.PI * 2 * i) / 9, d = 26 + Math.random() * 34;
        s.style.cssText = 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;' +
          '--tx:' + Math.round(Math.cos(a) * d) + 'px;' +
          '--ty:' + Math.round(Math.sin(a) * d) + 'px;' +
          '--tr:' + Math.round(Math.random() * 220 - 110) + 'deg';
        document.body.appendChild(s);
        setTimeout(function (el) { return function () { el.remove(); }; }(s), 600);
      }
    });
  }

  /* ============ 3. SCROLL: progress + nav + to-top ============ */
  function initScrollUI() {
    var bar = $('#progress'), nav = $('#nav'), top = $('#toTop');
    var lastY = 0;
    function onScroll() {
      var y = window.scrollY;
      var h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
      if (nav) {
        nav.classList.toggle('scrolled', y > 30);
        nav.classList.toggle('hidden-up', y > 560 && y > lastY && !document.body.classList.contains('menu-open'));
      }
      if (top) top.classList.toggle('show', y > 700);
      lastY = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); });
  }

  /* ============ 4. NAV MOBILE ============ */
  function initMobileNav() {
    var burger = $('#navBurger'), panel = $('#navMobile');
    if (!burger || !panel) return;
    function set(open) {
      burger.classList.toggle('open', open);
      panel.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () { set(!panel.classList.contains('open')); });
    $$('a', panel).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', function () { if (innerWidth >= 900) set(false); });
  }

  /* ============ 5. REVEALS + SPLIT + SCRAMBLE ============ */
  function splitChars(el) {
    /* chars are grouped inside .word wrappers (white-space:nowrap) so lines
       wrap between words, never mid-word; spaces stay as real text nodes */
    function splitIntoWords(host, text) {
      text.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { host.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span');
        w.className = 'word';
        part.split('').forEach(function (c) {
          var sp = document.createElement('span');
          sp.className = 'ch';
          sp.style.setProperty('--ci', ci++);
          sp.textContent = c;
          w.appendChild(sp);
        });
        host.appendChild(w);
      });
    }
    var lines = $$('.ln', el);
    if (!lines.length) lines = [el];
    var ci = 0;
    lines.forEach(function (ln) {
      var frag = document.createDocumentFragment();
      Array.prototype.slice.call(ln.childNodes).forEach(function (node) {
        if (node.nodeType === 3) {
          splitIntoWords(frag, node.textContent);
        } else if (node.nodeType === 1) {
          var txt = node.textContent;
          node.innerHTML = '';
          splitIntoWords(node, txt);
          frag.appendChild(node);
        }
      });
      ln.innerHTML = '';
      ln.appendChild(frag);
    });
  }
  function scramble(el) {
    var orig = el.textContent;
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/@';
    var frames = 22, i = 0;
    (function tick() {
      el.textContent = orig.split('').map(function (c, k) {
        if (c === ' ') return ' ';
        return k < (i / frames) * orig.length ? c : chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      if (i++ < frames) setTimeout(tick, 26); else el.textContent = orig;
    })();
  }
  function initReveals() {
    $$('[data-split]').forEach(splitChars);
    /* NOTE: .clip-reveal is NOT observed directly — fully clipped elements report
       zero intersection in Chrome. It opens via an ancestor .reveal getting .in. */
    var els = $$('.reveal,.reveal-l,.reveal-r,.zoom-reveal,[data-split]');
    if (REDUCED || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      $$('[data-scramble]').forEach(function (e) { e.textContent = e.textContent; });
      return;
    }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        var sc = en.target.matches('[data-scramble]') ? en.target : en.target.querySelector('[data-scramble]');
        if (sc && !sc.dataset.done) { sc.dataset.done = '1'; scramble(sc); }
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ============ 6. COUNTERS ============ */
  function initCounters() {
    $$('[data-count]').forEach(function (el) {
      var target = el.getAttribute('data-count');
      var suffix = el.getAttribute('data-suffix') || '';
      var io;
      function run() {
        if (!/^\d+$/.test(target)) { el.textContent = target; return; }
        var n = parseInt(target, 10), t0 = null, dur = 1500;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
      if (REDUCED || !('IntersectionObserver' in window)) { el.textContent = target; return; }
      io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { run(); io.disconnect(); } });
      }, { threshold: 0.5 });
      io.observe(el);
    });
  }

  /* ============ 7. MARQUEES (seamless + velocity skew) ============ */
  function initMarquees() {
    $$('.marquee-track').forEach(function (track) {
      var base = track.innerHTML;
      var copies = 1;
      track.innerHTML = base;
      function fill() {
        var w = track.scrollWidth, need = Math.max(innerWidth * 2, 1200);
        while (track.scrollWidth < need && copies < 12) { track.innerHTML += base; copies++; }
        if (copies % 2) { track.innerHTML += base; copies++; }
      }
      fill();
      window.addEventListener('resize', function () {
        if (track.scrollWidth < innerWidth * 2) { track.innerHTML += base; copies++; }
      });
    });
    if (REDUCED) return;
    var last = window.scrollY, vel = 0, ticking = false;
    var tracks = $$('.marquee-track');
    function loop() {
      var y = window.scrollY;
      vel += ((y - last) - vel) * 0.12;
      last = y;
      var skew = Math.max(-8, Math.min(8, vel * 0.28));
      tracks.forEach(function (t) { t.style.transform = 'skewX(' + skew.toFixed(2) + 'deg)'; });
      requestAnimationFrame(loop);
    }
    if (tracks.length) requestAnimationFrame(loop);
  }

  /* ============ 8. HERO SLIDER + PARALLAX + FLICKER ============ */
  function initHero() {
    var slides = $$('.hero-slide'), dots = $$('.hero-dot');
    if (slides.length) {
      var idx = 0, timer = null;
      function show(i) {
        idx = (i + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle('on', k === idx); });
        dots.forEach(function (d, k) { d.classList.toggle('on', k === idx); });
      }
      function auto() { clearInterval(timer); timer = setInterval(function () { show(idx + 1); }, 6000); }
      dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); auto(); }); });
      show(0); auto();
    }
    if (FINE && !REDUCED) {
      var hero = $('.hero'), bg = $('.hero-bg');
      if (hero && bg) {
        hero.addEventListener('mousemove', function (e) {
          var r = hero.getBoundingClientRect();
          var dx = (e.clientX - r.width / 2) / r.width, dy = (e.clientY - r.height / 2) / r.height;
          bg.style.transform = 'translate(' + (dx * -14) + 'px,' + (dy * -10) + 'px)';
        }, { passive: true });
        hero.addEventListener('mouseleave', function () { bg.style.transform = 'translate(0,0)'; });
      }
      /* random red flicker on title chars */
      var title = $('.hero-title');
      if (title) {
        setInterval(function () {
          var chs = $$('.ch', title);
          if (!chs.length) return;
          var c = chs[Math.floor(Math.random() * chs.length)];
          c.style.color = 'var(--red)'; c.style.webkitTextStroke = '0';
          setTimeout(function () { c.style.color = ''; c.style.webkitTextStroke = ''; }, 260);
        }, 1500);
      }
    }
  }

  /* ============ 9. HERO PARTICLES (embers) ============ */
  function initParticles() {
    var cv = $('#heroCanvas');
    if (!cv || REDUCED || innerWidth < 768 || !FINE) return;
    var ctx = cv.getContext('2d');
    var hero = cv.closest('.hero');
    var running = false, raf = null;
    var W, H, P = [];
    var N = Math.min(70, Math.floor(innerWidth / 22));
    function size() {
      var dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.offsetWidth; H = cv.offsetHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn() {
      P = [];
      for (var i = 0; i < N; i++) P.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 0.8 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.22, vy: -0.25 - Math.random() * 0.5,
        a: 0.25 + Math.random() * 0.55, tw: Math.random() * Math.PI * 2,
        red: Math.random() > 0.42
      });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.x += p.vx; p.y += p.vy; p.tw += 0.03;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        var al = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.fillStyle = p.red ? 'rgba(255,46,46,' + al + ')' : 'rgba(255,255,255,' + (al * 0.75) + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    size(); spawn();
    window.addEventListener('resize', function () { size(); spawn(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (en.isIntersecting && !running) { running = true; raf = requestAnimationFrame(draw); }
          else if (!en.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
        });
      }).observe(hero);
    } else { running = true; draw(); }
  }

  /* ============ 10. MAGNETIC ============ */
  function initMagnetic() {
    if (!FINE || REDUCED) return;
    $$('[data-magnet]').forEach(function (el) {
      var str = parseFloat(el.getAttribute('data-magnet')) || 0.3;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * str;
        var y = (e.clientY - r.top - r.height / 2) * str;
        el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = 'translate(0,0)'; });
    });
  }

  /* ============ 11. TILT ============ */
  function initTilt() {
    if (!FINE || REDUCED) return;
    $$('[data-tilt]').forEach(function (el) {
      var max = 6;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (px * 100) + '%');
        el.style.setProperty('--my', (py * 100) + '%');
        el.style.transform =
          'perspective(900px) rotateY(' + ((px - 0.5) * max) + 'deg) rotateX(' + ((0.5 - py) * max) + 'deg) translateY(-2px)';
      }, { passive: true });
      el.addEventListener('mouseleave', function () { el.style.transform = 'translate(0,0)'; });
    });
  }

  /* ============ 12. WORKS RAIL (drag + skew) ============ */
  function initRail() {
    var rail = $('#worksRail');
    if (!rail) return;
    var prev = $('#worksPrev'), next = $('#worksNext');
    function step() {
      var card = rail.querySelector('.work-card');
      return card ? card.getBoundingClientRect().width + 18 : 380;
    }
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });

    var down = false, startX = 0, startL = 0, moved = 0;
    rail.addEventListener('pointerdown', function (e) {
      down = true; moved = 0; startX = e.clientX; startL = rail.scrollLeft;
      rail.classList.add('dragging');
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      rail.scrollLeft = startL - dx;
    });
    window.addEventListener('pointerup', function () {
      down = false; rail.classList.remove('dragging');
    });
    rail.addEventListener('click', function (e) { if (moved > 8) e.preventDefault(); }, true);
    /* velocity skew */
    if (!REDUCED) {
      var last = rail.scrollLeft, v = 0;
      (function sk() {
        v += ((rail.scrollLeft - last) - v) * 0.14;
        last = rail.scrollLeft;
        var s = Math.max(-5, Math.min(5, v * 0.16));
        $$('.work-card', rail).forEach(function (c) { c.style.transform = 'skewX(' + s.toFixed(2) + 'deg)'; });
        requestAnimationFrame(sk);
      })();
    }
  }

  /* ============ 13. TABS ============ */
  function initTabs() {
    $$('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.getAttribute('data-tab');
        $$('.tab-btn').forEach(function (b) { b.classList.toggle('on', b === btn); });
        $$('.tab-panel').forEach(function (p) { p.classList.toggle('on', p.id === id); });
        $$('.tab-panel.on .reveal:not(.in),.tab-panel.on [data-split]:not(.in)').forEach(function (el) { el.classList.add('in'); });
      });
    });
  }

  /* ============ 14. FAQ ============ */
  function initFaq() {
    $$('.faq-item').forEach(function (item) {
      var q = item.querySelector('.faq-q'), a = item.querySelector('.faq-a');
      if (!q || !a) return;
      q.addEventListener('click', function () {
        var open = item.classList.contains('open');
        $$('.faq-item.open').forEach(function (o) {
          o.classList.remove('open');
          o.querySelector('.faq-a').style.maxHeight = null;
        });
        if (!open) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
      });
    });
  }

  /* ============ 15. LIVE ROI ============ */
  function naira(n) { return '₦' + Math.round(n).toLocaleString('en-NG'); }
  function initRoi() {
    var spend = $('#dieselSpend'), years = $('#yearsSpend');
    if (!spend || !years) return;
    var out = $('#roiOut'), val = $('#roiDiesel'), verdict = $('#roiVerdict');
    var shown = 0;
    function rollTo(target) {
      var from = shown, t0 = null, dur = 600;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        shown = from + (target - from) * (1 - Math.pow(1 - p, 3));
        if (val) val.textContent = naira(shown);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    function calc() {
      var s = parseFloat(spend.value) || 0, y = parseFloat(years.value) || 0;
      if (s <= 0 || y <= 0) { if (out) out.classList.remove('show'); return; }
      var total = s * 365 * y;
      rollTo(total);
      if (verdict) {
        if (total > 1800000) {
          var months = Math.max(1, Math.round(1800000 / (s * 30)));
          verdict.innerHTML = 'You would spend <b>' + naira(total) + '</b> on fuel in ' + y + ' year' + (y > 1 ? 's' : '') +
            '. Our ₦1.8M entry system pays for itself in about <b>' + months + ' month' + (months > 1 ? 's' : '') + '</b> — everything after that is profit.';
        } else {
          verdict.innerHTML = 'Your fuel spend is ' + naira(total) + ' over ' + y + ' year' + (y > 1 ? 's' : '') +
            '. A student kit from ₦500K already beats that — talk to us.';
        }
      }
      if (out) out.classList.add('show');
    }
    [spend, years].forEach(function (i) { i.addEventListener('input', calc); });
    var btn = $('#roiBtn');
    if (btn) btn.addEventListener('click', calc);
    calc();
  }

  /* ============ 16. TESTIMONIALS ============ */
  function initTests() {
    var track = $('#testTrack'), dots = $$('.test-dot');
    if (!track || !dots.length) return;
    var idx = 0, timer = null;
    function go(i) {
      idx = (i + dots.length) % dots.length;
      track.style.transform = 'translateX(-' + idx * 100 + '%)';
      dots.forEach(function (d, k) { d.classList.toggle('on', k === idx); });
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6500); }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); auto(); }); });
    if (!REDUCED) auto();
  }

  /* ============ 17. WHATSAPP FORM ============ */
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
      var text = 'Hello Abeigh-Tech, I am ' + name + '.' +
        '\n\n*Phone:* ' + phone +
        '\n*Location:* ' + location +
        '\n*Service Needed:* ' + service +
        '\n*Details:* ' + message;
      window.open('https://wa.me/2349155927815?text=' + encodeURIComponent(text), '_blank');
    });
  }

  /* ============ 18. LIVE CLOCK (Lagos) ============ */
  function initClock() {
    var els = $$('[data-clock]');
    if (!els.length) return;
    var fmt;
    try { fmt = new Intl.DateTimeFormat('en-NG', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }); }
    catch (e) { fmt = null; }
    function tick() {
      var t = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8);
      els.forEach(function (el) { el.textContent = t; });
    }
    tick(); setInterval(tick, 1000);
  }

  /* ============ 19. YEAR ============ */
  function year() { $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); }); }

  /* ============ 20. SMOOTH data-scroll ============ */
  function initScrollTo() {
    $$('[data-scroll]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        var el = document.getElementById(this.getAttribute('data-scroll'));
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' }); }
      });
    });
  }

  /* ============ BOOT ============ */
  function init() {
    initPreloader();
    initCursor();
    initScrollUI();
    initMobileNav();
    initReveals();
    initCounters();
    initMarquees();
    initHero();
    initParticles();
    initMagnetic();
    initTilt();
    initRail();
    initTabs();
    initFaq();
    initRoi();
    initTests();
    initForm();
    initClock();
    initScrollTo();
    year();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
