/* ============================================================
   motion.js — V3 Minimal Choreography (<4 KB vanilla JS)
   ONE motion job per site + safe preloaders + scroll-revealed dock.
   Respects prefers-reduced-motion and leaves content 100% readable
   without JS.
   ============================================================ */
(function () {
  var html = document.documentElement;
  var body = document.body;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  html.classList.add('js-ready');

  /* ---- 1. Preloaders (Gabriel % count / Trionn logo draw) ---- */
  var preloader = document.querySelector('.preloader');
  if (!preloader || reduced) {
    html.classList.add('preloader-done');
  } else {
    var mode = preloader.getAttribute('data-preloader');
    var countEl = preloader.querySelector('[data-count]');
    var duration = mode === 'logo' ? 740 : 680;
    var start = performance.now();

    function finishPreloader() {
      html.classList.add('preloader-leaving');
      window.setTimeout(function () {
        html.classList.add('preloader-done');
      }, 420);
    }

    if (mode === 'count' && countEl) {
      function tickCount(now) {
        var t = Math.min(1, (now - start) / duration);
        // Smooth ease-out cubic
        var eased = 1 - Math.pow(1 - t, 3);
        var pct = Math.round(eased * 100);
        countEl.textContent = (pct < 10 ? '0' : '') + pct + '%';
        if (t < 1) {
          window.requestAnimationFrame(tickCount);
        } else {
          window.setTimeout(finishPreloader, 80);
        }
      }
      window.requestAnimationFrame(tickCount);
    } else {
      window.setTimeout(finishPreloader, duration);
    }
  }

  /* ---- 2. IntersectionObserver slow editorial reveals ---- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- 3. Synchronized Noun + Full-Bleed Photo Swapper ---- */
  var stages = document.querySelectorAll('[data-swap-stage]');
  stages.forEach(function (stage) {
    var triggers = stage.querySelectorAll('[data-swap-trigger]');
    var total = parseInt(stage.getAttribute('data-swap-count') || '3', 10);
    var idx = 0;
    var timer = null;

    function setIndex(next) {
      idx = ((next % total) + total) % total;
      stage.setAttribute('data-active-index', String(idx));
      triggers.forEach(function (btn, i) {
        btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
        btn.classList.toggle('is-active', i === idx);
      });
    }

    setIndex(0);

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = parseInt(btn.getAttribute('data-swap-trigger') || '0', 10);
        setIndex(target);
        stopAuto();
      });
    });

    function startAuto() {
      if (reduced || timer) return;
      timer = window.setInterval(function () {
        setIndex(idx + 1);
      }, 3200);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (!reduced) {
      stage.addEventListener('mouseenter', stopAuto);
      stage.addEventListener('mouseleave', startAuto);
      stage.addEventListener('focusin', stopAuto);
      startAuto();
    }
  });

  /* ---- 4. Passive Scroll Handler: sticky bar + gentle parallax ---- */
  var parallaxEls = document.querySelectorAll('[data-scroll-parallax]');
  var ticking = false;

  function onScroll() {
    ticking = false;
    var sy = window.scrollY || window.pageYOffset || 0;
    if (body) {
      body.classList.toggle('scrolled-past-hero', sy > 180);
    }
    if (!reduced && parallaxEls.length) {
      var vh = window.innerHeight || 1;
      for (var i = 0; i < parallaxEls.length; i++) {
        var el = parallaxEls[i];
        var r = el.getBoundingClientRect();
        var p = (vh - r.top) / Math.max(1, vh + r.height);
        p = p < 0 ? 0 : (p > 1 ? 1 : p);
        el.style.setProperty('--p', p.toFixed(4));
      }
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  onScroll();
})();
