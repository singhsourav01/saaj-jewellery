/* =====================================================================
   smooth-scroll.js — Lenis smooth scrolling synced with GSAP
   ScrollTrigger. Disabled for reduced-motion users. Touch devices keep
   native scrolling (Lenis default). Keyboard, anchors and history work.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;

  S.smooth = {
    init: function () {
      var root = document.documentElement;
      var hasGsap = window.gsap && window.ScrollTrigger;
      if (!window.Lenis || root.classList.contains('no-motion')) { bindAnchors(); return; }

      try {
        var lenis = new window.Lenis({
          duration: 1.15,
          easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
          smoothWheel: true,
          wheelMultiplier: 1,
          anchors: false
        });
        S.lenis = lenis;
        if (hasGsap) {
          lenis.on('scroll', window.ScrollTrigger.update);
          window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
          window.gsap.ticker.lagSmoothing(0);
        } else {
          var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
          requestAnimationFrame(raf);
        }
      } catch (e) {
        console.warn('Smooth scroll unavailable', e);
        S.lenis = null;
      }
      bindAnchors();
    }
  };

  /* In-page anchor links scroll smoothly and keep focus accessible */
  function bindAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || a.hasAttribute('data-scroll-top')) return;
      var id = a.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      var offset = -((document.querySelector('.header-bar') || {}).offsetHeight || 0);
      if (S.lenis) S.lenis.scrollTo(target, { offset: offset, duration: 1.4 });
      else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: document.documentElement.classList.contains('no-motion') ? 'auto' : 'smooth' });
      history.pushState(null, '', '#' + id);
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      setTimeout(function () { target.focus({ preventScroll: true }); }, 500);
    });
    /* Arriving with a hash: wait for layout then align */
    if (location.hash.length > 1) {
      var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t) setTimeout(function () { if (S.lenis) S.lenis.scrollTo(t, { immediate: true, offset: -80 }); else t.scrollIntoView(); }, 300);
    }
  }
})();
