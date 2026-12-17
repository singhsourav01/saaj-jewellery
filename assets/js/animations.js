/* =====================================================================
   animations.js — GSAP + ScrollTrigger motion system
   ---------------------------------------------------------------------
   Data attributes:
     data-reveal        fade/slide up on enter (batched + staggered)
     data-clip[=left]   clip-path mask reveal
     data-split         heading split into words, words rise in
     data-words         paragraph words brighten as you scroll (scrub)
     data-parallax="n"  vertical parallax (n = yPercent range)
     data-magnetic      magnetic hover on fine pointers
     .sheen             one-off golden light sweep on enter
   All hidden states are applied only after GSAP is confirmed (see
   animations.css), so content is always visible if anything fails.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var root = document.documentElement;
  var gsap, ST;

  var A = (S.anim = { enabled: false });

  /* ---------------- Text splitting ---------------- */
  function splitNode(node, cls) {
    Array.prototype.slice.call(node.childNodes).forEach(function (child) {
      if (child.nodeType === 3) {
        var parts = child.textContent.split(/(\s+)/);
        var frag = document.createDocumentFragment();
        parts.forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span');
          w.className = 'w';
          if (cls === 'split') {
            var inner = document.createElement('span');
            inner.className = 'w-inner';
            inner.textContent = part;
            w.appendChild(inner);
          } else w.textContent = part;
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') {
        splitNode(child, cls);
      }
    });
  }
  A.split = function (el) {
    if (el.__split) return;
    el.__split = true;
    splitNode(el, 'split');
  };

  /* ---------------- Reveal binding (also used for dynamic content) ---------------- */
  A.bind = function (scope) {
    if (!A.enabled) return;
    scope = scope || document;

    var reveals = U.$$('[data-reveal]:not([data-bound])', scope);
    reveals.forEach(function (el) { el.setAttribute('data-bound', ''); });
    if (reveals.length) {
      ST.batch(reveals, {
        start: 'top 90%',
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, overwrite: true });
        }
      });
    }

    U.$$('[data-clip]:not([data-bound])', scope).forEach(function (el) {
      el.setAttribute('data-bound', '');
      gsap.to(el, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });

    U.$$('[data-split]:not([data-bound])', scope).forEach(function (el) {
      el.setAttribute('data-bound', '');
      A.split(el);
      gsap.to(el.querySelectorAll('.w-inner'), {
        y: 0, yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onStart: function () { el.classList.add('is-in'); var p = el.parentElement; if (p) p.classList.add('is-in'); }
      });
    });

    U.$$('.sheen:not([data-bound]), .step:not([data-bound])', scope).forEach(function (el) {
      el.setAttribute('data-bound', '');
      ST.create({
        trigger: el, start: 'top 80%', once: true,
        onEnter: function () { el.classList.add(el.classList.contains('step') ? 'is-in' : 'is-sheened'); }
      });
    });
  };

  /* ---------------- Scrubbed effects ---------------- */
  function bindScrub() {
    var lite = U.isLite();

    U.$$('[data-words]').forEach(function (el) {
      splitNode(el, 'words');
      gsap.fromTo(el.querySelectorAll('.w'), { opacity: 0.16 }, {
        opacity: 1, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: true }
      });
    });

    if (!lite) {
      U.$$('[data-parallax]').forEach(function (el) {
        var amt = parseFloat(el.getAttribute('data-parallax')) || 10;
        gsap.fromTo(el, { yPercent: -amt }, {
          yPercent: amt, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });
    }

    /* Footer wordmark rises letter by letter */
    var wm = U.$$('.footer-wordmark span');
    if (wm.length) {
      gsap.from(wm, {
        yPercent: 100, opacity: 0, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.footer-wordmark', start: 'top bottom', end: 'bottom bottom', scrub: 1 }
      });
    }

    /* Decorative SVG ornaments draw themselves */
    U.$$('.ornament-draw').forEach(function (svg) {
      var shapes = svg.querySelectorAll('path, circle');
      shapes.forEach(function (s) {
        var len = (s.getTotalLength && s.getTotalLength()) || 300;
        s.style.strokeDasharray = len;
        s.style.strokeDashoffset = len;
      });
      gsap.to(shapes, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: 0.05, scrollTrigger: { trigger: svg, start: 'top 85%', once: true } });
    });
  }

  /* ---------------- 04 Signature pinned story ---------------- */
  function bindSignature() {
    var sec = U.$('.signature');
    if (!sec) return;
    var img = sec.querySelector('.sig-frame img');
    var photo = sec.querySelector('.sig-photo');
    var copy = sec.querySelector('.sig-copy');
    var details = sec.querySelectorAll('.sig-details li');
    var cta = sec.querySelector('.sig-cta');
    var big = sec.querySelector('.sig-bigtype');
    var dark = sec.querySelector('.sig-bg-dark');
    var hint = sec.querySelector('.sig-hint');

    gsap.set(img, { scale: 1.9 });
    gsap.set(photo, { opacity: 1, clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set([copy, cta], { opacity: 0, y: 40 });
    gsap.set(details, { opacity: 0, x: 30 });
    gsap.set(big, { opacity: 0, scale: 0.85 });

    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: sec, start: 'top top', end: '+=320%', scrub: 1, pin: sec.querySelector('.sig-pin'), anticipatePin: 1, invalidateOnRefresh: true }
    });
    tl.to(hint, { opacity: 0, duration: 0.4 }, 0)
      .to(img, { scale: 1, duration: 2.2, ease: 'power1.inOut' }, 0)
      .to(big, { opacity: 1, scale: 1, duration: 1.6 }, 0.2)
      .to(details, { opacity: 1, x: 0, stagger: 0.35, duration: 0.6 }, 1.4)
      .to(copy, { opacity: 1, y: 0, duration: 0.8 }, 2.0)
      .to(photo, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power2.inOut' }, 3.0)
      .to(dark, { opacity: 1, duration: 1.4 }, 3.0)
      .to(details, { opacity: 0.35, duration: 0.6 }, 3.2)
      .to(big, { opacity: 0.4, duration: 0.6 }, 3.2)
      .to(cta, { opacity: 1, y: 0, duration: 0.6 }, 4.2)
      .to({}, { duration: 0.6 });
  }

  /* ---------------- 05 Bridal horizontal scroll ---------------- */
  function bindBridal() {
    var sec = U.$('.bridal-h');
    if (!sec) return;
    var track = sec.querySelector('.bh-track');
    var mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', function () {
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 }
      });
      sec.querySelectorAll('.bh-media img').forEach(function (im) {
        gsap.fromTo(im, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
      var big = sec.querySelector('.bh-bigword');
      if (big) gsap.to(big, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: function () { return '+=' + dist(); }, scrub: true } });
      sec.querySelectorAll('.bh-chapter').forEach(function (ch) {
        gsap.from(ch.querySelectorAll('h3, p, .bh-num'), { opacity: 0, y: 40, stagger: 0.08, ease: 'expo.out', duration: 1, scrollTrigger: { trigger: ch, containerAnimation: tween, start: 'left 85%', once: true } });
      });
    });
  }

  /* ---------------- Intro floating details ---------------- */
  function bindFloats() {
    U.$$('[data-float]').forEach(function (el) {
      var amt = parseFloat(el.getAttribute('data-float')) || 60;
      gsap.fromTo(el, { y: amt }, { y: -amt, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  function bindMagnetic() {
    if (!U.finePointer()) return;
    U.$$('[data-magnetic]').forEach(function (el) {
      var xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
      var yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
    });
  }

  A.refresh = function () { if (ST) ST.refresh(); };

  A.init = function () {
    gsap = window.gsap; ST = window.ScrollTrigger;
    if (!gsap || !ST || root.classList.contains('no-motion')) return;
    gsap.registerPlugin(ST);
    A.enabled = true;
    root.classList.add('anim-ready');
    try {
      A.bind(document);
      bindScrub();
      bindSignature();
      bindBridal();
      bindFloats();
      bindMagnetic();
    } catch (e) {
      console.warn('Animation setup failed; showing static content.', e);
      root.classList.remove('anim-ready');
    }
    /* Recalculate once fonts and images settle */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
    window.addEventListener('load', function () { ST.refresh(); });
  };
})();
