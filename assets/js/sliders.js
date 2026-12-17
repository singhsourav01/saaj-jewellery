/* =====================================================================
   sliders.js — cinematic hero slider (custom, GSAP-enhanced) and
   draggable Swiper carousels.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;

  /* ------------------------------------------------------------------
     Hero slider: autoplay 8s, progress bars, pause, prev/next, swipe,
     keyboard arrows, pauses when hidden or off-screen.
     ------------------------------------------------------------------ */
  function initHero() {
    var hero = U.$('#hero');
    if (!hero) return;
    var slides = U.$$('.hero-slide', hero);
    var bars = U.$$('.hero-progress button', hero);
    var countEl = hero.querySelector('[data-hero-count]');
    var pauseBtn = hero.querySelector('[data-hero-pause]');
    var DURATION = 8000;
    var index = 0, elapsed = 0, last = 0, playing = !document.documentElement.classList.contains('no-motion');
    var visible = true, userPaused = !playing, rafId = null;
    var gsap = S.anim && S.anim.enabled ? window.gsap : null;

    function setInert(slide, on) {
      if ('inert' in slide) slide.inert = on;
      slide.setAttribute('aria-hidden', on ? 'true' : 'false');
    }

    function animateIn(slide, dir) {
      if (!gsap) return;
      var media = slide.querySelector('.hero-media');
      var lines = slide.querySelectorAll('.hero-title .line > *');
      var rest = slide.querySelectorAll('.label, .hero-text, .btn-row');
      gsap.killTweensOf([media, lines, rest]);
      var from = dir < 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';
      if (slide.querySelector('.hero-arch')) {
        gsap.fromTo(slide.querySelector('.hero-arch'), { clipPath: 'inset(100% 0% 0% 0%)', y: 40 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.6, ease: 'expo.inOut' });
      } else {
        gsap.fromTo(media, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
      }
      gsap.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.45 });
      gsap.fromTo(rest, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.7 });
    }

    function paintBars() {
      bars.forEach(function (b, i) {
        var bar = b.querySelector('i');
        b.classList.toggle('is-done', i < index);
        b.setAttribute('aria-current', i === index ? 'true' : 'false');
        if (bar) bar.style.transform = i < index ? 'scaleX(1)' : i > index ? 'scaleX(0)' : 'scaleX(' + Math.min(1, elapsed / DURATION) + ')';
      });
    }

    function go(i, dir) {
      if (i === index) return;
      var old = slides[index];
      index = (i + slides.length) % slides.length;
      var next = slides[index];
      old.classList.remove('is-active');
      setInert(old, true);
      next.classList.add('is-active');
      setInert(next, false);
      // restart Ken Burns zoom
      U.$$('img', next).forEach(function (im) { im.style.animation = 'none'; void im.offsetWidth; im.style.animation = ''; });
      animateIn(next, dir || 1);
      elapsed = 0;
      if (countEl) countEl.innerHTML = '<b>' + U.pad(index + 1) + '</b> / ' + U.pad(slides.length);
      paintBars();
    }

    function tick(now) {
      rafId = requestAnimationFrame(tick);
      var dt = last ? now - last : 0;
      last = now;
      if (!playing || !visible || document.hidden) return;
      elapsed += dt;
      var bar = bars[index] && bars[index].querySelector('i');
      if (bar) bar.style.transform = 'scaleX(' + Math.min(1, elapsed / DURATION) + ')';
      if (elapsed >= DURATION) go(index + 1, 1);
    }

    function setPlaying(p) {
      playing = p;
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', p ? 'false' : 'true');
        pauseBtn.setAttribute('aria-label', p ? 'Pause slideshow' : 'Play slideshow');
        pauseBtn.innerHTML = U.icon(p ? 'pause' : 'play');
      }
    }

    slides.forEach(function (s, i) { setInert(s, i !== 0); });
    if (gsap) {
      gsap.set(slides[0].querySelectorAll('.hero-title .line > *'), { yPercent: 110 });
      gsap.set(slides[0].querySelectorAll('.label, .hero-text, .btn-row'), { opacity: 0 });
    }
    setPlaying(playing);
    paintBars();

    hero.addEventListener('click', function (e) {
      if (e.target.closest('[data-hero-next]')) go(index + 1, 1);
      else if (e.target.closest('[data-hero-prev]')) go(index - 1, -1);
      else if (e.target.closest('[data-hero-pause]')) { userPaused = playing; setPlaying(!playing); }
      else {
        var b = e.target.closest('.hero-progress button');
        if (b) { var bi = bars.indexOf(b); go(bi, bi > index ? 1 : -1); }
      }
    });
    hero.addEventListener('keydown', function (e) {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') go(index + 1, 1);
      if (e.key === 'ArrowLeft') go(index - 1, -1);
    });
    /* Swipe */
    var sx = null, sy = null;
    hero.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; } });
    hero.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      sx = null;
    });
    hero.addEventListener('pointercancel', function () { sx = null; });
    /* Pause off-screen and while keyboard focus is inside */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.25 }).observe(hero);
    }
    hero.addEventListener('focusin', function () { if (playing) { setPlaying(false); hero.__focusPaused = true; } });
    hero.addEventListener('focusout', function (e) {
      if (hero.__focusPaused && !hero.contains(e.relatedTarget)) { hero.__focusPaused = false; if (!userPaused) setPlaying(true); }
    });

    /* Start after the intro finishes */
    S.whenIntroDone(function () {
      animateIn(slides[0], 1);
      rafId = requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------
     Draggable carousels (Swiper). Falls back to native scroll-snap.
     ------------------------------------------------------------------ */
  function initCarousels() {
    if (!window.Swiper) return;
    U.$$('[data-carousel]').forEach(function (el) {
      var wrap = el.closest('[data-carousel-wrap]') || el.parentElement;
      try {
        new window.Swiper(el, {
          slidesPerView: 'auto',
          spaceBetween: 24,
          grabCursor: true,
          freeMode: { enabled: true, momentum: true, momentumRatio: 0.6 },
          keyboard: { enabled: true, onlyInViewport: true },
          a11y: { enabled: true },
          scrollbar: { el: wrap.querySelector('.swiper-scrollbar'), draggable: true },
          navigation: { nextEl: wrap.querySelector('[data-carousel-next]'), prevEl: wrap.querySelector('[data-carousel-prev]') },
          breakpoints: { 1024: { spaceBetween: 36 } }
        });
      } catch (e) { console.warn('Carousel unavailable', e); }
    });
  }

  S.sliders = {
    init: function () {
      try { initHero(); } catch (e) { console.warn('Hero slider failed', e); }
      initCarousels();
    }
  };
})();
