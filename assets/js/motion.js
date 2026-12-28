/* ============================================================
   motion.js — Lightweight (<3 KB) scroll & pointer choreography
   No GSAP, no Lenis, native touch momentum preserved.
   Respects prefers-reduced-motion and leaves content 100% readable without JS.
   ============================================================ */
(function () {
  var html = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal observer (safe fallback if reduced motion)
  html.classList.add('js-ready');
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
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // Always check scroll-linked elements when reduced motion is off
  var progressStages = document.querySelectorAll('[data-scroll-stage]');
  var pinnedStages = document.querySelectorAll('[data-pinned-chapters]');
  var stackCards = document.querySelectorAll('[data-stack-card]');
  var hReels = document.querySelectorAll('[data-h-reel]');

  if (reduced) {
    html.style.setProperty('--scroll-pct', '0');
    pinnedStages.forEach(function (s) { s.setAttribute('data-active-step', '0'); });
    return;
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  var ticking = false;
  function updateScroll() {
    ticking = false;
    var vh = window.innerHeight || 1;
    var sy = window.scrollY || window.pageYOffset || 0;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    html.style.setProperty('--scroll-pct', clamp(sy / maxScroll, 0, 1).toFixed(4));

    // Normalized progress [0..1] for aperture hero / parallax stages
    for (var i = 0; i < progressStages.length; i++) {
      var el = progressStages[i];
      var r = el.getBoundingClientRect();
      var total = r.height + vh;
      var p = clamp((vh - r.top) / Math.max(1, total), 0, 1);
      var heroP = clamp((-r.top) / Math.max(1, vh * 0.85), 0, 1);
      el.style.setProperty('--p', p.toFixed(4));
      el.style.setProperty('--hp', heroP.toFixed(4));
    }

    // Pinned multi-chapter crossfade stage (Salon)
    for (var j = 0; j < pinnedStages.length; j++) {
      var st = pinnedStages[j];
      var sr = st.getBoundingClientRect();
      var travel = Math.max(1, sr.height - vh);
      var sp = clamp((-sr.top) / travel, 0, 1);
      st.style.setProperty('--sp', sp.toFixed(4));
      var steps = parseInt(st.getAttribute('data-pinned-chapters') || '3', 10);
      var idx = Math.min(steps - 1, Math.floor(sp * steps));
      if (st.getAttribute('data-active-step') !== String(idx)) {
        st.setAttribute('data-active-step', String(idx));
      }
    }

    // Sticky stacking deck scale-down depth (Restaurant)
    for (var k = 0; k < stackCards.length; k++) {
      var card = stackCards[k];
      var next = stackCards[k + 1];
      if (!next) {
        card.style.setProperty('--cover', '0');
        continue;
      }
      var nr = next.getBoundingClientRect();
      var cover = clamp((vh - nr.top) / Math.max(1, vh * 0.72), 0, 1);
      card.style.setProperty('--cover', cover.toFixed(4));
    }

    // Desktop horizontal parallax reel scrub (Workshop)
    var isDesktop = window.innerWidth >= 900;
    for (var m = 0; m < hReels.length; m++) {
      var reel = hReels[m];
      if (!isDesktop) {
        reel.style.setProperty('--hx', '0px');
        continue;
      }
      var rr = reel.parentElement.getBoundingClientRect();
      var rp = clamp((vh - rr.top) / Math.max(1, vh + rr.height), 0, 1);
      var maxShift = Math.max(0, reel.scrollWidth - reel.parentElement.clientWidth);
      reel.style.setProperty('--hx', (-maxShift * 0.55 * rp).toFixed(1) + 'px');
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateScroll();

  // Desktop-only pointer specular light & gentle micro-tilt
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    var interactives = document.querySelectorAll('.glass-interactive');
    interactives.forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width) * 100;
        var y = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty('--mx', x.toFixed(1) + '%');
        card.style.setProperty('--my', y.toFixed(1) + '%');
        if (card.hasAttribute('data-tilt')) {
          var rx = ((y - 50) / 50) * -4.2;
          var ry = ((x - 50) / 50) * 4.8;
          card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
          card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        }
      }, { passive: true });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }, { passive: true });
    });
  }
})();
