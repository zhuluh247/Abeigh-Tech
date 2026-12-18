/* ============================================================
   ABEIGH-TECH — SOLAR HOUSE EDITION (v5)
   Solar-reactive interactions + slide page transitions.
   Vanilla JS. No dependencies.
   ============================================================ */
(function () {
  'use strict';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp  = function (a, b, t) { return a + (b - a) * t; };
  var rand  = function (a, b) { return a + Math.random() * (b - a); };

  /* ================= PRELOADER (battery charging) ================= */
  function initPreloader() {
    var pre = $('#preloader');
    if (!pre) { document.body.classList.add('ready'); return; }
    if (sessionStorage.getItem('pt-nav') === '1' || REDUCED) {
      pre.remove(); document.body.classList.add('ready'); return;
    }
    var num = $('.pre-count b', pre), bar = $('i', pre), v = 0, last = 0;
    function step(ts) {
      if (!last) last = ts;
      var dt = (ts - last) / 1000; last = ts;
      v = Math.min(100, v + dt * rand(52, 84));
      num.textContent = Math.floor(v);
      bar.style.width = v + '%';
      if (v < 100) requestAnimationFrame(step);
      else setTimeout(function () {
        pre.classList.add('done');
        document.body.classList.add('ready');
        setTimeout(function () { pre.remove(); }, 900);
      }, 180);
    }
    requestAnimationFrame(step);
  }

  /* ================= CUSTOM CURSOR + SPARKS ================= */
  function initCursor() {
    if (window.matchMedia('(pointer:coarse)').matches || REDUCED) return;
    var dot = document.createElement('div'), ring = document.createElement('div');
    dot.className = 'cursor-dot'; ring.className = 'cursor-ring';
    ring.innerHTML = '<span class="cursor-label"></span>';
    document.body.appendChild(dot); document.body.appendChild(ring);
    document.body.classList.add('cursor-on');
    var mx = -100, my = -100, rx = -100, ry = -100, label = $('.cursor-label', ring);
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + (mx - 3.5) + 'px,' + (my - 3.5) + 'px)';
      var t = e.target;
      var dark = t.closest && t.closest('.night,.footer,.cta-band,.marquee-dark,.nav-mobile-foot');
      document.body.classList.toggle('cur-dark', !!dark);
      var drag = t.closest && t.closest('.works-rail');
      document.body.classList.toggle('cur-drag', !!drag);
      if (drag) label.textContent = 'DRAG';
      var hov = t.closest && t.closest('a,button,input,select,textarea,label,.faq-q');
      document.body.classList.toggle('cur-hover', !!hov && !drag);
    });
    document.addEventListener('mouseleave', function () { document.body.classList.add('cur-hide'); });
    document.addEventListener('mouseenter', function () { document.body.classList.remove('cur-hide'); });
    (function follow() {
      rx = lerp(rx, mx, .16); ry = lerp(ry, my, .16);
      ring.style.transform = 'translate(' + (rx - 19) + 'px,' + (ry - 19) + 'px)';
      requestAnimationFrame(follow);
    })();
    document.addEventListener('pointerdown', function (e) {
      for (var i = 0; i < 6; i++) {
        var s = document.createElement('i');
        s.className = 'spark' + (Math.random() > .5 ? ' w' : '');
        s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
        s.style.setProperty('--tx', rand(-46, 46) + 'px');
        s.style.setProperty('--ty', rand(-46, 46) + 'px');
        s.style.setProperty('--tr', rand(-260, 260) + 'deg');
        document.body.appendChild(s);
        setTimeout(function (el) { return function () { el.remove(); }; }(s), 600);
      }
    });
  }

  /* ================= SCROLL UI ================= */
  function initScrollUI() {
    var nav = $('#nav'), prog = $('#progress'), top = $('.to-top'), lastY = 0;
    function onScroll() {
      var y = window.scrollY || 0;
      var h = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
      if (nav) {
        nav.classList.toggle('scrolled', y > 40);
        if (y > lastY && y > 320) nav.classList.add('hidden-up'); else nav.classList.remove('hidden-up');
      }
      if (top) top.classList.toggle('show', y > 700);
      lastY = y;
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (top) top.addEventListener('click', function () { scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); });
  }

  /* ================= MOBILE NAV ================= */
  function initMobileNav() {
    var burger = $('#navBurger'), panel = $('#navMobile');
    if (!burger || !panel) return;
    function set(open) {
      burger.classList.toggle('open', open);
      panel.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
      document.body.classList.toggle('no-scroll', open);
    }
    burger.addEventListener('click', function () { set(!panel.classList.contains('open')); });
    $$('a', panel).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    addEventListener('resize', function () { if (innerWidth >= 900) set(false); });
  }

  /* ================= TEXT SPLIT + SCRAMBLE ================= */
  function splitChars(el) {
    if (el.dataset.done) return; el.dataset.done = '1';
    var lines = $$('.ln', el);
    if (!lines.length) lines = [el];
    lines.forEach(function (ln) {
      Array.prototype.slice.call(ln.childNodes).forEach(function (node) {
        if (node.nodeType === 3) {
          var frag = document.createDocumentFragment();
          node.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.style.whiteSpace = 'nowrap';
            part.split('').forEach(function (c) {
              var s = document.createElement('span'); s.className = 'ch'; s.textContent = c; w.appendChild(s);
            });
            frag.appendChild(w);
          });
          ln.replaceChild(frag, node);
        }
      });
    });
    $$('.ch', el).forEach(function (c, i) { c.style.transitionDelay = (i * 14) + 'ms'; });
  }
  function scramble(el) {
    var orig = el.textContent, chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*', k = 0;
    (function tick() {
      el.textContent = orig.split('').map(function (c, i) {
        if (i < k || c === ' ') return c;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      k += 1.4;
      if (k <= orig.length) setTimeout(tick, 26);
      else el.textContent = orig;
    })();
  }
  function initReveals() {
    $$('[data-split]').forEach(splitChars);
    var els = $$('.reveal,.clip-reveal');
    if (REDUCED || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      $$('[data-scramble]').forEach(scramble);
      return;
    }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        var sc = en.target.matches('[data-scramble]') ? en.target : $('[data-scramble]', en.target);
        if (sc && !sc.dataset.done) { sc.dataset.done = '1'; scramble(sc); }
        io.unobserve(en.target);
      });
    }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
    var ks = $$('.sec-kicker[data-scramble]');
    var io2 = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { scramble(en.target); io2.unobserve(en.target); }
      });
    }, { threshold: .6 });
    ks.forEach(function (e) { io2.observe(e); });
  }

  /* ================= COUNTERS ================= */
  function initCounters() {
    $$('[data-count]').forEach(function (el) {
      var target = el.getAttribute('data-count');
      var suffix = el.getAttribute('data-suffix') || '';
      var num = parseFloat(target);
      if (isNaN(num) || REDUCED) { el.textContent = target + suffix; return; }
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (!en.isIntersecting) return; io.disconnect();
          var v = 0, last = 0, dur = 1500;
          function step(ts) {
            if (!last) last = ts;
            var p = clamp((ts - last) / dur, 0, 1);
            v = Math.floor(num * (1 - Math.pow(1 - p, 4)));
            el.textContent = v + suffix;
            if (p < 1) requestAnimationFrame(step); else el.textContent = target + suffix;
          }
          requestAnimationFrame(step);
        });
      }, { threshold: .5 });
      io.observe(el);
    });
  }

  /* ================= MARQUEES ================= */
  function initMarquees() {
    var tracks = $$('.marquee-track'), data = [];
    tracks.forEach(function (track) {
      track.innerHTML += track.innerHTML + track.innerHTML;
      data.push({ el: track, x: 0, dir: track.closest('.marquee-ghost') ? -1 : 1, w: 0 });
      var measure = function () { data.forEach(function (d) { if (d.el === track) d.w = track.scrollWidth / 3; }); };
      measure(); addEventListener('resize', measure);
    });
    if (REDUCED) return;
    var skew = 0, lastY = scrollY;
    (function loop() {
      var dy = scrollY - lastY; lastY = scrollY;
      skew = lerp(skew, clamp(dy * .35, -7, 7), .08);
      data.forEach(function (d) {
        d.x -= .66 * d.dir;
        if (d.x <= -d.w) d.x += d.w;
        if (d.dir === -1 && d.x >= 0) d.x -= d.w;
        d.el.style.transform = 'translateX(' + d.x.toFixed(2) + 'px) skewX(' + skew.toFixed(2) + 'deg)';
      });
      requestAnimationFrame(loop);
    })();
  }

  /* ================= PAGE SLIDE TRANSITIONS ================= */
  function initPageTransitions() {
    var overlay = $('#ptOverlay');
    if (!overlay) return;
    var DUR_OUT = 600;
    function exitTo(url) {
      if (sessionStorage.getItem('pt-nav') === '1') { location.href = url; return; }
      sessionStorage.setItem('pt-nav', '1');
      overlay.classList.add('run');
      document.body.classList.add('pt-exit', 'no-scroll');
      setTimeout(function () { location.href = url; }, DUR_OUT);
    }
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:|wa\.me)/i.test(href)) {
        if (href && href.indexOf(location.origin) === 0 && /\.html/i.test(href)) {
          e.preventDefault(); exitTo(href);
        }
        return;
      }
      if (/\.html(\?|#|$)/i.test(href)) { e.preventDefault(); exitTo(href); }
    });
    /* entrance on the new page */
    if (sessionStorage.getItem('pt-nav') === '1') {
      sessionStorage.removeItem('pt-nav');
      document.body.classList.add('pt-enter');
      overlay.classList.add('instant');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          overlay.classList.remove('instant');
          overlay.classList.add('run', 'leave');
          document.body.classList.remove('pt-exit');
          document.body.classList.add('pt-exit-done');
          setTimeout(function () {
            overlay.classList.remove('run', 'leave');
            document.body.classList.remove('no-scroll', 'pt-exit-done');
          }, 780);
        });
      });
    }
    /* bfcache / history */
    addEventListener('pageshow', function (e) {
      if (e.persisted) {
        overlay.classList.remove('run', 'leave', 'instant');
        document.body.classList.remove('pt-exit', 'no-scroll');
        sessionStorage.removeItem('pt-nav');
      }
    });
  }

  /* ================= SOLAR HOUSE (hero service animation) ================= */
  function initSolarHouse() {
    var scene = $('#solarHouse');
    if (!scene) return;
    var stage = $('#shStage'), sun = $('#shSun'), svg = $('#shSvg');
    var path = $('#shPath'), host = $('#shPhotons');
    var cells = $$('.sh-cell', scene);
    var kwEl = $('#shKw'), battFill = $('#shBattFill'), battPct = $('#shBattPct');
    var NS = 'http://www.w3.org/2000/svg';

    /* --- photons: sun -> roof array (viewBox coords, scales with the svg) --- */
    var photons = [], L = path ? path.getTotalLength() : 0, visible = true;
    function makePhoton(p, sp, r, color) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', r);
      c.setAttribute('fill', color);
      c.setAttribute('opacity', '0');
      host.appendChild(c);
      return { el: c, p: p, sp: sp, bonus: false };
    }
    if (path && !REDUCED) {
      for (var i = 0; i < 8; i++) {
        photons.push(makePhoton(rand(0, 1), rand(.0032, .006),
          i % 3 === 0 ? '4.2' : '3', i % 3 === 0 ? '#FF1E1E' : '#FF7A5C'));
      }
    }
    function burst(n) {
      if (REDUCED || !path) return;
      for (var i = 0; i < n; i++) {
        var b = makePhoton(0, rand(.008, .013), rand(2.4, 4).toFixed(1),
          Math.random() > .4 ? '#FF1E1E' : '#FFB14E');
        b.bonus = true; photons.push(b);
      }
    }
    (function flow() {
      if (visible && photons.length) {
        for (var i = photons.length - 1; i >= 0; i--) {
          var pt = photons[i];
          pt.p += pt.sp;
          if (pt.p >= 1) {
            if (pt.bonus) { pt.el.parentNode.removeChild(pt.el); photons.splice(i, 1); continue; }
            pt.p = 0; pt.sp = rand(.0032, .006);
          }
          var pos = path.getPointAtLength(pt.p * L);
          var fade = pt.p < .14 ? pt.p / .14 : pt.p > .82 ? (1 - pt.p) / .18 : 1;
          pt.el.setAttribute('cx', pos.x.toFixed(1));
          pt.el.setAttribute('cy', pos.y.toFixed(1));
          pt.el.setAttribute('opacity', (fade * .95).toFixed(2));
        }
      }
      requestAnimationFrame(flow);
    })();

    /* --- reactive parallax: sun drifts, scene leans toward the cursor --- */
    if (!REDUCED) {
      var tx = 0, ty = 0, cx = 0, cy = 0, rx = 0, ry = 0, crx = 0, cry = 0;
      stage.addEventListener('mousemove', function (e) {
        var r = stage.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
        tx = nx * 22; ty = ny * 16; ry = nx * 3.1; rx = -ny * 3.1;
      });
      stage.addEventListener('mouseleave', function () { tx = ty = rx = ry = 0; });
      (function tiltLoop() {
        cx = lerp(cx, tx, .07); cy = lerp(cy, ty, .07);
        crx = lerp(crx, rx, .07); cry = lerp(cry, ry, .07);
        if (sun) sun.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
        svg.style.transform = 'rotateX(' + crx.toFixed(2) + 'deg) rotateY(' + cry.toFixed(2) + 'deg)';
        requestAnimationFrame(tiltLoop);
      })();
    }

    /* --- surge: tap the sun, the whole house reacts --- */
    if (sun) {
      sun.addEventListener('click', function () {
        scene.classList.remove('surge');
        void scene.offsetWidth;
        scene.classList.add('surge');
        burst(7);
        if (kwEl) kwEl.innerHTML = '8.6<small> kW</small>';
        setTimeout(function () { scene.classList.remove('surge'); }, 1600);
      });
    }

    /* --- array ripple under the cursor --- */
    if (cells.length) {
      var panel = $('.sh-pannel', scene), hot = -1;
      panel.addEventListener('mousemove', function (e) {
        var r = panel.getBoundingClientRect();
        var col = clamp(Math.floor(((e.clientX - r.left) / r.width) * 4), 0, 3);
        var row = clamp(Math.floor(((e.clientY - r.top) / r.height) * 2), 0, 1);
        var idx = row * 4 + col;
        if (idx === hot) return; hot = idx;
        cells.forEach(function (c, i) {
          c.classList.toggle('hot', Math.abs(i - idx) <= 1 && Math.abs(i % 4 - idx % 4) <= 1);
        });
      });
      panel.addEventListener('mouseleave', function () {
        hot = -1; cells.forEach(function (c) { c.classList.remove('hot'); });
      });
    }

    /* --- live readouts --- */
    if (kwEl && !REDUCED) {
      setInterval(function () {
        if (!scene.classList.contains('surge')) {
          kwEl.innerHTML = rand(3.6, 5.8).toFixed(1) + '<small> kW</small>';
        }
      }, 900);
    }
    if (battFill && battPct) {
      if (REDUCED) { battFill.style.width = '87%'; battPct.innerHTML = '87<small>%</small>'; }
      else {
        var level = 64, dir = 1;
        setInterval(function () {
          level += dir * .22;
          if (level >= 92) dir = -1;
          if (level <= 70) dir = 1;
          battFill.style.width = level.toFixed(0) + '%';
          battPct.innerHTML = level.toFixed(0) + '<small>% CHG</small>';
        }, 60);
      }
    }

    /* --- save battery: pause photons when the scene is off-screen --- */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { visible = en.isIntersecting; });
      }, { threshold: 0 }).observe(scene);
    }
  }

  /* ================= CELL WALL (reactive solar field) ================= */
  function initCellWall() {
    var wall = $('#cellWall');
    if (!wall) return;
    var N = 100;
    for (var i = 0; i < N; i++) {
      var d = document.createElement('i'); d.className = 'cw-cell'; wall.appendChild(d);
    }
    var cells = $$('.cw-cell', wall);
    if (REDUCED) return;
    var cols = 20, litTimer = [];
    wall.addEventListener('mousemove', function (e) {
      var r = wall.getBoundingClientRect();
      var cx = (e.clientX - r.left) / r.width * cols;
      var cy = (e.clientY - r.top) / r.height * (N / cols);
      cells.forEach(function (c, i) {
        var x = i % cols, y = Math.floor(i / cols);
        var dist = Math.abs(x - cx) + Math.abs(y - cy);
        if (dist < 2.4) { c.classList.add('lit'); clearTimeout(litTimer[i]); litTimer[i] = setTimeout(function (el) { return function () { el.classList.remove('lit'); }; }(c), 420); }
      });
    });
    /* idle sun sweep every 4s */
    var t = 0;
    setInterval(function () {
      var visible = wall.getBoundingClientRect().top < innerHeight && wall.getBoundingClientRect().bottom > 0;
      if (!visible) return;
      t += 1;
      var head = (t * 1.7) % (cols + N / cols + 8);
      cells.forEach(function (c, i) {
        var x = i % cols, y = Math.floor(i / cols);
        if (Math.abs(x + y - head) < 1.1) {
          c.classList.add('lit');
          setTimeout(function (el) { return function () { el.classList.remove('lit'); }; }(c), 380);
        }
      });
    }, 45);
  }

  /* ================= SYSTEMS TABS ================= */
  function initTabs() {
    var btns = $$('.tab-btn'), panels = $$('.tab-panel');
    if (!btns.length || !panels.length) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-tab');
        btns.forEach(function (x) { x.classList.toggle('on', x === b); });
        panels.forEach(function (p, i) { p.classList.toggle('on', i === +t); });
        if (!REDUCED) {
          var active = panels[+t];
          active.classList.add('tab-pop');
          setTimeout(function () { active.classList.remove('tab-pop'); }, 500);
        }
      });
    });
  }

  /* ================= ROI CALCULATOR ================= */
  function initROI() {
    var fuel = $('#roiFuel'), years = $('#roiYears'), out = $('#roiOut');
    if (!fuel || !years || !out) return;
    var genV = $('#roiGenCost'), solV = $('#roiSolCost'), beV = $('#roiBreak');
    function fmt(n) { return '\u20A6' + Math.round(n).toLocaleString('en-NG'); }
    function calc() {
      var f = parseFloat(fuel.value) || 0, y = parseFloat(years.value) || 0;
      if (f <= 0 || y <= 0) { out.classList.remove('show'); return; }
      out.classList.add('show');
      var gen = f * 365 * y;
      var solar = 1800000 + Math.max(0, (f / 15000) - 1) * 1600000;
      var months = Math.max(1, Math.round((solar / (f * 30)) * 12 * 0.62));
      genV.textContent = fmt(gen);
      solV.textContent = 'From ' + fmt(solar);
      if (beV) beV.textContent = months + ' months';
      genV.classList.add('tick');
      setTimeout(function () { genV.classList.remove('tick'); }, 200);
    }
    fuel.addEventListener('input', calc);
    years.addEventListener('input', calc);
    calc();
  }

  /* ================= WORKS RAIL (drag) ================= */
  function initRail() {
    var rail = $('.works-rail');
    if (!rail) return;
    var down = false, sx = 0, sl = 0;
    rail.addEventListener('pointerdown', function (e) {
      down = true; sx = e.clientX; sl = rail.scrollLeft;
      rail.classList.add('dragging'); rail.setPointerCapture(e.pointerId);
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      rail.scrollLeft = sl - (e.clientX - sx) * 1.35;
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      rail.addEventListener(ev, function () { down = false; rail.classList.remove('dragging'); });
    });
  }

  /* ================= TESTIMONIALS ================= */
  function initTests() {
    var wrap = $('.test-wrap');
    if (!wrap) return;
    var track = $('.test-track', wrap), cards = $$('.test-card', track), dots = $$('.test-dots button', wrap);
    if (!cards.length) return;
    var idx = 0, timer;
    function go(i) {
      idx = (i + cards.length) % cards.length;
      track.style.transform = 'translateX(-' + (idx * 100) + '%)';
      dots.forEach(function (d, k) { d.classList.toggle('on', k === idx); });
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6000); }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); auto(); }); });
    var x0 = null;
    wrap.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    wrap.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 48) { go(idx + (dx < 0 ? 1 : -1)); auto(); }
    });
    wrap.addEventListener('mouseenter', function () { clearInterval(timer); });
    wrap.addEventListener('mouseleave', auto);
    go(0); auto();
  }

  /* ================= FAQ ================= */
  function initFAQ() {
    $$('.faq-item').forEach(function (item) {
      var q = $('.faq-q', item), a = $('.faq-a', item);
      if (!q || !a) return;
      q.addEventListener('click', function () {
        var open = item.classList.contains('open');
        $$('.faq-item.open').forEach(function (o) {
          o.classList.remove('open'); $('.faq-a', o).style.maxHeight = '0px';
        });
        if (!open) {
          item.classList.add('open');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });
  }

  /* ================= CONTACT FORM → WHATSAPP ================= */
  function initForm() {
    var form = $('#waForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (id) { var el = $('#' + id); return el ? el.value.trim() : ''; };
      var msg =
        'Hello Abeigh-Tech!\n\n' +
        'Name: ' + (g('fName') || '—') + '\n' +
        'Phone: ' + (g('fPhone') || '—') + '\n' +
        'Location: ' + (g('fLoc') || '—') + '\n' +
        'Service: ' + (g('fNeed') || 'General Inquiry') + '\n\n' +
        'Details: ' + (g('fMsg') || '—');
      window.open('https://wa.me/2349155927815?text=' + encodeURIComponent(msg), '_blank');
    });
  }

  /* ================= MAGNETIC BUTTONS ================= */
  function initMagnets() {
    if (REDUCED) return;
    $$('[data-magnet]').forEach(function (el) {
      var s = parseFloat(el.getAttribute('data-magnet')) || .2;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * s;
        var y = (e.clientY - r.top - r.height / 2) * s;
        el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ================= WAT CLOCK ================= */
  function initClock() {
    var el = $('[data-clock]');
    if (!el) return;
    function tick() {
      try {
        el.textContent = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Africa/Lagos'
        }).format(new Date());
      } catch (err) { el.textContent = new Date().toLocaleTimeString('en-GB'); }
    }
    tick(); setInterval(tick, 1000);
  }

  /* ================= NIGHT STARS ================= */
  function initStars() {
    $$('.night-stars').forEach(function (host) {
      for (var i = 0; i < 42; i++) {
        var s = document.createElement('i');
        s.style.left = rand(0, 100) + '%';
        s.style.top = rand(0, 100) + '%';
        s.style.animationDelay = rand(0, 3) + 's';
        s.style.animationDuration = rand(2, 4.5) + 's';
        host.appendChild(s);
      }
    });
  }

  /* ================= BOOT ================= */
  function boot() {
    initPreloader();
    initCursor();
    initScrollUI();
    initMobileNav();
    initReveals();
    initCounters();
    initMarquees();
    initPageTransitions();
    initSolarHouse();
    initCellWall();
    initTabs();
    initROI();
    initRail();
    initTests();
    initFAQ();
    initForm();
    initMagnets();
    initClock();
    initStars();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
