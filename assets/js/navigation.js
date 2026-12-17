/* =====================================================================
   navigation.js — header behaviour, mega menu, mobile navigation,
   page transitions, scroll progress, back-to-top
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var nav = (S.nav = {});
  var root = document.documentElement;

  /* ------------------------------------------------------------------
     Page transitions (burgundy curtain). Navigation still works without
     JS because every link is a normal <a href>.
     ------------------------------------------------------------------ */
  nav.transitionTo = function (url) {
    var curtain = U.$('.page-curtain');
    if (!curtain || root.classList.contains('no-motion')) { location.href = url; return; }
    try { sessionStorage.setItem('saaj-curtain', '1'); } catch (e) { /* ignore */ }
    curtain.classList.remove('is-revealing', 'is-covered');
    void curtain.offsetWidth;
    curtain.classList.add('is-covering');
    setTimeout(function () { location.href = url; }, 520);
  };

  function revealCurtain() {
    var curtain = U.$('.page-curtain');
    if (!curtain) return;
    if (root.classList.contains('curtain-in')) {
      curtain.classList.add('is-covered');
      root.classList.remove('curtain-in');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          curtain.classList.add('is-revealing');
          curtain.classList.remove('is-covered');
        });
      });
      setTimeout(function () { curtain.classList.remove('is-revealing'); }, 900);
    }
  }

  function isInternal(a) {
    if (!a || !a.href || a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return false;
    var url;
    try { url = new URL(a.href, location.href); } catch (e) { return false; }
    if (url.origin !== location.origin) return false;
    if (!/^https?:|^file:/.test(url.protocol)) return false;
    /* Same page anchor → let smooth-scroll handle it */
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return false;
    return /\.html$|\/$/.test(url.pathname);
  }

  function bindTransitions() {
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest('a');
      if (!isInternal(a)) return;
      e.preventDefault();
      nav.transitionTo(a.href);
    });
    /* Back/forward cache: never leave the curtain covering the page */
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) {
        var c = U.$('.page-curtain');
        if (c) c.className = 'page-curtain';
        root.classList.remove('curtain-in');
      }
    });
  }

  /* ------------------------------------------------------------------
     Header states
     ------------------------------------------------------------------ */
  function bindHeader() {
    var header = U.$('#site-header');
    if (!header) return;
    var darkHero = document.body.classList.contains('has-dark-hero');
    var lastY = window.scrollY, ticking = false;
    var progress = U.$('.scroll-progress span');
    var toTop = U.$('.to-top');
    var ring = toTop && toTop.querySelector('.bar');

    function update() {
      ticking = false;
      var y = window.scrollY;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var p = Math.min(1, Math.max(0, y / max));
      var megaOpen = header.classList.contains('mega-open');
      header.classList.toggle('is-transparent', darkHero && y < 40 && !megaOpen);
      header.classList.toggle('is-compact', y > 40);
      var hide = y > 240 && y > lastY + 2 && !megaOpen && !root.classList.contains('menu-open');
      var show = y < lastY - 2 || y <= 240;
      if (hide) header.classList.add('is-hidden');
      else if (show) header.classList.remove('is-hidden');
      root.classList.toggle('header-hidden', header.classList.contains('is-hidden'));
      lastY = y;
      if (progress) progress.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (toTop) {
        toTop.classList.toggle('is-visible', y > window.innerHeight * .8);
        if (ring) ring.style.strokeDashoffset = (151 - 151 * p).toFixed(1);
      }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', U.debounce(update, 150));
    update();
    nav.updateHeader = update;
  }

  /* ------------------------------------------------------------------
     Mega menu (desktop)
     ------------------------------------------------------------------ */
  function bindMega() {
    var header = U.$('#site-header');
    var trigger = header && header.querySelector('[data-mega-trigger]');
    var mega = header && header.querySelector('.mega');
    if (!trigger || !mega) return;
    var li = trigger.closest('li');
    var timer;
    var desktop = window.matchMedia('(min-width: 1024px)');

    function open() {
      if (!desktop.matches) return;
      clearTimeout(timer);
      mega.classList.add('is-open');
      header.classList.add('mega-open');
      trigger.setAttribute('aria-expanded', 'true');
      if (nav.updateHeader) nav.updateHeader();
    }
    function close(now) {
      clearTimeout(timer);
      var fn = function () {
        mega.classList.remove('is-open');
        header.classList.remove('mega-open');
        trigger.setAttribute('aria-expanded', 'false');
        if (nav.updateHeader) nav.updateHeader();
      };
      if (now) fn(); else timer = setTimeout(fn, 180);
    }
    li.addEventListener('mouseenter', open);
    li.addEventListener('mouseleave', function () { close(); });
    mega.addEventListener('mouseenter', open);
    mega.addEventListener('mouseleave', function () { close(); });
    trigger.addEventListener('focus', open);
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); open(); var f = mega.querySelector('a'); if (f) f.focus(); }
    });
    header.addEventListener('focusout', function () {
      setTimeout(function () { if (!li.contains(document.activeElement) && !mega.contains(document.activeElement)) close(true); }, 10);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mega.classList.contains('is-open')) { close(true); trigger.focus(); }
    });
  }

  /* ------------------------------------------------------------------
     Mobile navigation overlay
     ------------------------------------------------------------------ */
  function bindMobile() {
    var toggle = U.$('.menu-toggle');
    var panel = U.$('#mobile-nav');
    if (!toggle || !panel) return;
    var isOpen = false;

    function open() {
      isOpen = true;
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      root.classList.add('menu-open');
      S.lockScroll(true);
      requestAnimationFrame(function () { requestAnimationFrame(function () { panel.classList.add('is-open'); }); });
      setTimeout(function () { var c = panel.querySelector('[data-close-menu]'); if (c) c.focus(); }, 80);
    }
    function close() {
      if (!isOpen) return;
      isOpen = false;
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      root.classList.remove('menu-open');
      S.lockScroll(false);
      setTimeout(function () { if (!isOpen) panel.hidden = true; }, 700);
      toggle.focus();
    }
    toggle.addEventListener('click', open);
    panel.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-menu]')) close();
      var acc = e.target.closest('.acc-trigger');
      if (acc) {
        var sub = document.getElementById(acc.getAttribute('aria-controls'));
        var exp = acc.getAttribute('aria-expanded') === 'true';
        acc.setAttribute('aria-expanded', String(!exp));
        if (sub) sub.classList.toggle('is-open', !exp);
      }
    });
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      U.trapFocus(panel, e);
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) { if (m.matches) close(); });
    nav.closeMenu = close;
  }

  /* ------------------------------------------------------------------
     Misc global controls
     ------------------------------------------------------------------ */
  function bindGlobalControls() {
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-lang-toggle]')) { e.preventDefault(); S.toggleLang(); return; }
      if (e.target.closest('[data-scroll-top]')) {
        e.preventDefault();
        if (S.lenis) S.lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: root.classList.contains('no-motion') ? 'auto' : 'smooth' });
        var skip = U.$('.skip-link');
        if (skip) setTimeout(function () { skip.focus({ preventScroll: true }); }, 400);
      }
    });
  }

  nav.init = function () {
    revealCurtain();
    bindTransitions();
    bindHeader();
    bindMega();
    bindMobile();
    bindGlobalControls();
  };
})();
