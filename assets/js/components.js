/* =====================================================================
   components.js — shared utilities, icons and reusable UI
   (header, mega menu, mobile nav, footer, floating actions, modal,
   toast, search shell, ornament artwork)
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var D = (S.data = S.data || {});
  var t = S.t;

  /* ------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------ */
  var U = (S.util = {});
  U.$ = function (sel, root) { return (root || document).querySelector(sel); };
  U.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  /** Escape text for safe insertion into HTML. Use for ALL dynamic data. */
  U.esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  U.param = function (name) { try { return new URLSearchParams(location.search).get(name); } catch (e) { return null; } };
  U.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  U.pad = function (n, len) { n = String(n); while (n.length < (len || 2)) n = '0' + n; return n; };
  U.html = function (str) { var tpl = document.createElement('template'); tpl.innerHTML = str.trim(); return tpl.content.firstElementChild; };
  U.debounce = function (fn, ms) { var id; return function () { var a = arguments, c = this; clearTimeout(id); id = setTimeout(function () { fn.apply(c, a); }, ms); }; };
  U.reducedMotion = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  U.finePointer = function () { return window.matchMedia('(hover: hover) and (pointer: fine)').matches; };
  U.isLite = function () {
    var c = navigator.hardwareConcurrency || 8, m = navigator.deviceMemory || 8;
    return c <= 4 || m <= 4 || (navigator.connection && navigator.connection.saveData);
  };
  U.collection = function (slug) { return (D.collections || []).find(function (c) { return c.slug === slug; }); };
  U.product = function (id) { return (D.products || []).find(function (p) { return p.id === id; }); };
  U.visibleCollections = function () {
    var showProposed = D.business && D.business.showProposedCategories;
    return (D.collections || []).filter(function (c) { return c.confirmed || showProposed; });
  };
  U.visibleOccasions = function () { return (D.occasions || []).filter(function (o) { return o.visible; }); };
  U.occasion = function (slug) { return (D.occasions || []).find(function (o) { return o.slug === slug; }); };

  /* ------------------------------------------------------------------
     Icons (inline SVG, stroke-based, 24×24)
     ------------------------------------------------------------------ */
  var P = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    heart: '<path d="M12 20.2s-7.6-4.6-7.6-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.6 2.5c0 5.5-7.6 10.1-7.6 10.1Z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1"/><path d="m4 6.5 8 6.2 8-6.2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrowRight: '<path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/>',
    arrowLeft: '<path d="M20 12H5M10.5 6.5 5 12l5.5 5.5"/>',
    arrowUp: '<path d="M12 20V5M6.5 10.5 12 5l5.5 5.5"/>',
    arrowUpRight: '<path d="M7 17 17 7M8.5 7H17v8.5"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    whatsapp: '<path d="M4.2 19.8 5.4 16A8.3 8.3 0 1 1 8.3 18.7Z"/><path d="M9.2 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c-.1.1-.1.3 0 .5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.7-.1l1.6.8c.2.1.3.3.3.5v.4c0 .4-.2.7-.6.9-.6.3-1.4.4-2.2.1a9 9 0 0 1-5-5c-.3-.8-.2-1.6.1-2.2Z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r=".6"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
    phone: '<path d="M6.5 3.8h2.6l1.3 4-1.9 1.3a10.6 10.6 0 0 0 6.4 6.4l1.3-1.9 4 1.3v2.6a1.8 1.8 0 0 1-2 1.8A15.6 15.6 0 0 1 4.7 5.8a1.8 1.8 0 0 1 1.8-2Z"/>',
    share: '<circle cx="17.5" cy="5.5" r="2.3"/><circle cx="6.5" cy="12" r="2.3"/><circle cx="17.5" cy="18.5" r="2.3"/><path d="m8.5 10.8 7-4M8.5 13.2l7 4"/>',
    zoom: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="1"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    diamond: '<path d="M12 3 20 12 12 21 4 12Z"/><path d="M12 7.5 16 12l-4 4.5L8 12Z"/>',
    sparkle: '<path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z"/>',
    store: '<path d="M4 9.5 5.5 4.5h13L20 9.5M4 9.5v10h16v-10M4 9.5c0 1.4 1.1 2.5 2.7 2.5S9.3 10.9 9.3 9.5c0 1.4 1.2 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1.1 2.5 2.6 2.5S20 10.9 20 9.5M10 19.5v-5h4v5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    refresh: '<path d="M19.5 12A7.5 7.5 0 1 1 17 6.4M19.5 4v4.5H15"/>',
    filter: '<path d="M4 6.5h16M7 12h10M10 17.5h4"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3.5 9h17v-3h-17zM12 6v14M12 6c-1-2.5-4.5-3-4.5-.8C7.5 6 9.5 6 12 6c2.5 0 4.5 0 4.5-.8 0-2.2-3.5-1.7-4.5.8Z"/>',
    ring: '<circle cx="12" cy="14.5" r="5.5"/><path d="M9.5 6.5 12 3.5l2.5 3L12 9z"/>'
  };
  U.icon = function (name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[name] || '') + '</svg>';
  };
  /* Filled play glyph */
  U.playIcon = function () { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>'; };

  /** Decorative ornament (mandala / rangoli-inspired), used for image-less tiles. */
  U.ornamentSVG = function (cls) {
    var petals = '';
    for (var i = 0; i < 12; i++) {
      petals += '<path transform="rotate(' + i * 30 + ' 100 100)" d="M100 28c10 16 10 34 0 46-10-12-10-30 0-46Z"/>';
      petals += '<circle transform="rotate(' + (i * 30 + 15) + ' 100 100)" cx="100" cy="22" r="2.2"/>';
    }
    return '<svg class="' + (cls || 'ornament-svg') + '" viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".7">' +
      '<circle cx="100" cy="100" r="94"/><circle cx="100" cy="100" r="86" stroke-dasharray="2 4"/>' + petals +
      '<circle cx="100" cy="100" r="24"/><path d="M100 76 124 100 100 124 76 100Z"/><circle cx="100" cy="100" r="8"/></svg>';
  };

  /** Monogram used in the brand mark / curtain / preloader. */
  U.brandMark = function () {
    var b = D.business || {};
    if (b.logo) return '<img src="' + U.esc(b.logo) + '" alt="' + U.esc(b.brandName) + '" width="160" height="54">';
    return '<span class="brand-word">SAAJ</span><span class="brand-sub">JEWELLERY</span>';
  };

  /* ------------------------------------------------------------------
     Scroll locking (works with Lenis)
     ------------------------------------------------------------------ */
  var locks = 0;
  S.lockScroll = function (on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    var locked = locks > 0;
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    if (S.lenis) { if (locked) S.lenis.stop(); else S.lenis.start(); }
  };

  /* ------------------------------------------------------------------
     Focus trap helper
     ------------------------------------------------------------------ */
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, iframe, video[controls], [tabindex]:not([tabindex="-1"])';
  U.trapFocus = function (container, e) {
    if (e.key !== 'Tab') return;
    var f = U.$$(FOCUSABLE, container).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  /* ------------------------------------------------------------------
     Modal — accessible dialog with focus trap, Escape, backdrop close
     ------------------------------------------------------------------ */
  function Modal(opts) {
    opts = opts || {};
    this.onClose = opts.onClose || null;
    this.el = U.html(
      '<div class="modal ' + (opts.className || '') + '" role="dialog" aria-modal="true" aria-label="' + U.esc(opts.label || '') + '" hidden>' +
        '<div class="modal-backdrop" data-close></div>' +
        '<div class="modal-panel" tabindex="-1" data-lenis-prevent>' +
          '<button class="icon-btn modal-close" type="button" data-close aria-label="' + U.esc(t('nav.close')) + '">' + U.icon('close') + '</button>' +
          '<div class="modal-content"></div>' +
        '</div>' +
      '</div>'
    );
    document.body.appendChild(this.el);
    this.content = this.el.querySelector('.modal-content');
    this.panel = this.el.querySelector('.modal-panel');
    var self = this;
    this.el.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) self.close(); });
    this.el.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); self.close(); }
      U.trapFocus(self.panel, e);
    });
  }
  Modal.prototype.open = function (content, label) {
    var self = this;
    this.opener = document.activeElement;
    if (label) this.el.setAttribute('aria-label', label);
    this.content.innerHTML = '';
    if (typeof content === 'string') this.content.innerHTML = content; else if (content) this.content.appendChild(content);
    if (S.applyI18n) S.applyI18n(this.content);
    this.el.hidden = false;
    if (!this.isOpen) S.lockScroll(true);
    this.isOpen = true;
    requestAnimationFrame(function () { requestAnimationFrame(function () { self.el.classList.add('is-open'); }); });
    setTimeout(function () { self.panel.focus({ preventScroll: true }); }, 60);
    document.documentElement.classList.add('modal-open');
    return this.content;
  };
  Modal.prototype.close = function () {
    if (!this.isOpen) return;
    var self = this;
    this.isOpen = false;
    this.el.classList.remove('is-open');
    S.lockScroll(false);
    document.documentElement.classList.remove('modal-open');
    if (this.onClose) this.onClose();
    setTimeout(function () { if (!self.isOpen) { self.el.hidden = true; self.content.innerHTML = ''; } }, 600);
    if (this.opener && this.opener.focus) this.opener.focus({ preventScroll: true });
  };
  S.Modal = Modal;

  /* ------------------------------------------------------------------
     Toast notifications
     ------------------------------------------------------------------ */
  S.toast = function (msg) {
    var wrap = U.$('.toast-wrap');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 450); }, 2400);
  };

  /* ------------------------------------------------------------------
     Header + mega menu + mobile navigation
     ------------------------------------------------------------------ */
  function navItem(href, key, page) {
    var cur = document.body.getAttribute('data-page') === page ? ' aria-current="page"' : '';
    return '<li><a class="nav-link" href="' + href + '"' + cur + '>' + U.esc(t(key)) + '</a></li>';
  }

  S.ui = S.ui || {};
  S.ui.renderHeader = function () {
    var mount = U.$('#site-header');
    if (!mount) return;
    var b = D.business || {};
    var colls = U.visibleCollections();
    var bridal = U.collection('bridal-jewellery');
    var pageAttr = document.body.getAttribute('data-page');
    var collCurrent = /^(collections|collection|product)$/.test(pageAttr) ? ' aria-current="page"' : '';

    mount.className = 'site-header';
    mount.innerHTML =
      '<div class="header-bar"><div class="header-inner">' +
        '<button class="icon-btn menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="' + U.esc(t('nav.menu')) + '"><span class="burger"><i></i><i></i></span></button>' +
        '<nav class="nav nav--left" aria-label="Primary"><ul role="list">' +
          '<li class="has-mega"><a class="nav-link" href="collections.html" data-mega-trigger aria-expanded="false" aria-controls="mega-menu"' + collCurrent + '>' + U.esc(t('nav.collections')) + '</a></li>' +
          navItem('bridal.html', 'nav.bridal', 'bridal') +
          navItem('rentals.html', 'nav.rentals', 'rentals') +
        '</ul></nav>' +
        '<a class="brand" href="index.html" aria-label="' + U.esc(b.brandName || 'SAAJ Jewellery') + ' — ' + U.esc(t('nav.home')) + '">' + U.brandMark() + '</a>' +
        '<div class="nav nav--right">' +
          '<ul class="nav-links" role="list">' + navItem('lookbook.html', 'nav.lookbook', 'lookbook') + navItem('about.html', 'nav.story', 'about') + '</ul>' +
          '<div class="header-actions">' +
            '<button class="lang-btn" type="button" data-lang-toggle aria-label="' + U.esc(t('lang.label')) + '"' + (S.lang === 'en' ? ' lang="mr"' : '') + '>' + U.esc(t('lang.switch')) + '</button>' +
            '<button class="icon-btn" type="button" data-open-search aria-label="' + U.esc(t('nav.search')) + '">' + U.icon('search') + '</button>' +
            '<a class="icon-btn wish-link" href="wishlist.html" aria-label="' + U.esc(t('nav.wishlist')) + '">' + U.icon('heart') + '<span class="wish-count" data-wish-count aria-hidden="true">0</span></a>' +
            '<a class="icon-btn contact-link" href="contact.html" aria-label="' + U.esc(t('nav.contact')) + '">' + U.icon('mail') + '</a>' +
          '</div>' +
        '</div>' +
      '</div></div>' +
      /* Mega menu */
      '<div class="mega" id="mega-menu" aria-label="' + U.esc(t('nav.collections')) + '">' +
        '<div class="mega-inner">' +
          '<div class="mega-col"><p class="label">' + U.esc(t('nav.categories')) + '</p><ul class="mega-list" role="list">' +
            colls.map(function (c) { return '<li><a href="collection.html?c=' + encodeURIComponent(c.slug) + '">' + U.esc(S.loc(c, 'name')) + '</a></li>'; }).join('') +
          '</ul><p style="margin-top:1.6rem"><a class="link-line" href="collections.html">' + U.esc(t('nav.viewAll')) + U.icon('arrowRight') + '</a></p></div>' +
          (bridal ? '<div class="mega-col mega-feature"><p class="label">' + U.esc(t('nav.featured')) + '</p>' +
            '<a class="media" href="collection.html?c=bridal-jewellery" tabindex="-1" aria-hidden="true"><img src="assets/images/bridal/bridal-necklace.webp" alt="" loading="lazy" width="900" height="649"></a>' +
            '<h3>' + U.esc(S.loc(bridal, 'name')) + '</h3><p class="muted small">' + U.esc(S.loc(bridal, 'short')) + '</p>' +
            '<a class="link-line" href="collection.html?c=bridal-jewellery">' + U.esc(t('btn.explore')) + U.icon('arrowRight') + '</a></div>' : '') +
          '<div class="mega-col"><a class="mega-editorial" href="rentals.html">' +
            '<img src="assets/images/hero/hero-bridal-800.webp" alt="" loading="lazy" width="800" height="400">' +
            '<div><span class="label">' + U.esc(t('nav.rentals')) + '</span><h3>' + U.esc(t('nav.rentShortcut')) + '</h3><span class="link-line">' + U.esc(t('btn.exploreRentals')) + U.icon('arrowRight') + '</span></div>' +
          '</a></div>' +
        '</div>' +
      '</div>';

    /* Mobile navigation overlay */
    var ig = (b.instagram && b.instagram.profile) || '#';
    var mobile = U.html(
      '<div class="mobile-nav" id="mobile-nav" role="dialog" aria-modal="true" aria-label="' + U.esc(t('nav.menu')) + '" hidden data-lenis-prevent>' +
        '<div class="mobile-nav-top"><a class="brand" href="index.html">' + U.brandMark() + '</a>' +
        '<button class="icon-btn icon-btn--outline" type="button" data-close-menu aria-label="' + U.esc(t('nav.close')) + '">' + U.icon('close') + '</button></div>' +
        '<ul class="mobile-nav-links" role="list">' +
          mItem(0, 'index.html', t('nav.home')) +
          '<li><span class="mn-item" style="--i:1"><button class="acc-trigger" type="button" aria-expanded="false" aria-controls="mn-collections">' + U.esc(t('nav.collections')) + U.icon('plus') + '</button></span>' +
            '<div class="mn-sub" id="mn-collections"><ul role="list">' +
              '<li><a href="collections.html">' + U.esc(t('nav.viewAll')) + '</a></li>' +
              colls.map(function (c) { return '<li><a href="collection.html?c=' + encodeURIComponent(c.slug) + '">' + U.esc(S.loc(c, 'name')) + '</a></li>'; }).join('') +
            '</ul></div></li>' +
          mItem(2, 'bridal.html', t('nav.bridal')) +
          mItem(3, 'rentals.html', t('nav.rentals')) +
          mItem(4, 'lookbook.html', t('nav.lookbook')) +
          mItem(5, 'reels.html', t('nav.reels')) +
          mItem(6, 'about.html', t('nav.story')) +
          mItem(7, 'contact.html', t('nav.contact')) +
        '</ul>' +
        '<div class="mobile-nav-foot">' +
          '<a href="' + U.esc(ig) + '" target="_blank" rel="noopener">' + U.icon('instagram') + 'Instagram</a>' +
          '<a href="' + U.esc(S.wa ? S.wa.link(S.wa.msg.general()) : b.whatsappBase) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + 'WhatsApp</a>' +
          '<button type="button" data-lang-toggle>' + U.icon('sparkle') + U.esc(t('lang.switch')) + '</button>' +
        '</div>' +
      '</div>'
    );
    document.body.appendChild(mobile);

    function mItem(i, href, label) {
      return '<li><span class="mn-item" style="--i:' + i + '"><a href="' + href + '">' + U.esc(label) + U.icon('arrowRight') + '</a></span></li>';
    }
  };

  /* ------------------------------------------------------------------
     Footer
     ------------------------------------------------------------------ */
  S.ui.renderFooter = function () {
    var mount = U.$('#site-footer');
    if (!mount) return;
    var b = D.business || {};
    var a = b.address || {};
    var ig = (b.instagram && b.instagram.profile) || '#';
    var wa = S.wa ? S.wa.link(S.wa.msg.general()) : b.whatsappBase;
    mount.className = 'site-footer';
    mount.innerHTML =
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<a class="brand" href="index.html" aria-label="' + U.esc(b.brandName) + '">' + U.brandMark() + '</a>' +
          '<p>' + U.esc(t('footer.desc')) + '</p>' +
          '<div class="footer-social">' +
            '<a class="icon-btn" href="' + U.esc(ig) + '" target="_blank" rel="noopener" aria-label="Instagram @' + U.esc(b.instagram && b.instagram.username) + '">' + U.icon('instagram') + '</a>' +
            '<a class="icon-btn" href="' + U.esc(wa) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + U.icon('whatsapp') + '</a>' +
          '</div>' +
        '</div>' +
        '<nav class="footer-col" aria-label="' + U.esc(t('footer.explore')) + '"><h2>' + U.esc(t('footer.explore')) + '</h2><ul role="list">' +
          '<li><a href="collections.html">' + U.esc(t('nav.collections')) + '</a></li>' +
          '<li><a href="bridal.html">' + U.esc(t('nav.bridal')) + '</a></li>' +
          '<li><a href="rentals.html">' + U.esc(t('nav.rentals')) + '</a></li>' +
          '<li><a href="lookbook.html">' + U.esc(t('nav.lookbook')) + '</a></li>' +
          '<li><a href="reels.html">' + U.esc(t('nav.reels')) + '</a></li>' +
        '</ul></nav>' +
        '<nav class="footer-col" aria-label="' + U.esc(t('footer.info')) + '"><h2>' + U.esc(t('footer.info')) + '</h2><ul role="list">' +
          '<li><a href="about.html">' + U.esc(t('nav.story')) + '</a></li>' +
          '<li><a href="contact.html">' + U.esc(t('nav.contact')) + '</a></li>' +
          '<li><a href="faq.html">' + U.esc(t('nav.faq')) + '</a></li>' +
          '<li><a href="wishlist.html">' + U.esc(t('nav.wishlist')) + '</a></li>' +
          '<li><a href="privacy.html">' + U.esc(t('nav.privacy')) + '</a></li>' +
        '</ul></nav>' +
        '<div class="footer-col"><h2>' + U.esc(t('footer.visit')) + '</h2>' +
          '<address>' + U.esc(b.brandName) + '<br>' + U.esc(a.locality) + ', ' + U.esc(a.city) + '<br>' + U.esc(a.region) + ' – ' + U.esc(a.postalCode) + '<br>' + U.esc(a.country) + '</address>' +
          '<ul role="list" style="margin-top:.8rem">' +
            '<li><a href="tel:' + U.esc(b.phoneE164) + '">' + U.esc(b.phoneDisplay) + '</a></li>' +
            '<li><a href="' + U.esc(b.mapsUrl) + '" target="_blank" rel="noopener">' + U.esc(t('btn.getDirections')) + ' ↗</a></li>' +
          '</ul></div>' +
      '</div>' +
      '<div class="footer-wordmark" aria-hidden="true"><span>S</span><span>A</span><span>A</span><span>J</span></div>' +
      '<div class="container footer-bottom">' +
        '<p>© <span data-year>' + new Date().getFullYear() + '</span> ' + U.esc(b.brandName) + '. ' + U.esc(t('footer.rights')) + '</p>' +
        '<a class="link-line" href="#top" data-scroll-top>' + U.esc(t('btn.backToTop')) + U.icon('arrowUp') + '</a>' +
      '</div>';
  };

  /* ------------------------------------------------------------------
     Global floating elements, overlays and shells
     ------------------------------------------------------------------ */
  S.ui.renderGlobals = function () {
    var b = D.business || {};
    var body = document.body;
    var frag = document.createDocumentFragment();
    function add(html) { var el = U.html(html); frag.appendChild(el); return el; }

    add('<div class="scroll-progress" aria-hidden="true"><span></span></div>');
    add('<div class="page-curtain" aria-hidden="true"><span class="pc-mark">SAAJ</span></div>');
    add('<a class="float-wa" href="' + U.esc(S.wa ? S.wa.link(S.wa.msg.general()) : b.whatsappBase) + '" target="_blank" rel="noopener" aria-label="' + U.esc(t('btn.whatsappUs')) + '">' + U.icon('whatsapp') + '<span class="fw-label">' + U.esc(t('btn.whatsappUs')) + '</span></a>');
    add('<button class="to-top" type="button" data-scroll-top aria-label="' + U.esc(t('btn.backToTop')) + '"><svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle class="track" cx="26" cy="26" r="24"/><circle class="bar" cx="26" cy="26" r="24"/></svg>' + U.icon('arrowUp', 'arrow') + '</button>');
    add('<div class="toast-wrap" role="status" aria-live="polite"></div>');
    add('<div class="cursor-dot" aria-hidden="true"></div>');
    add('<div class="cursor-ring" aria-hidden="true"><span class="cursor-label"></span></div>');
    add(
      '<div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="' + U.esc(t('nav.search')) + '" hidden data-lenis-prevent>' +
        '<button class="icon-btn icon-btn--outline search-close" type="button" data-close-search aria-label="' + U.esc(t('nav.close')) + '">' + U.icon('close') + '</button>' +
        '<div class="search-inner">' +
          '<p class="label">' + U.esc(t('nav.search')) + '</p>' +
          '<form class="search-field" role="search" action="collections.html">' + U.icon('search') +
            '<label class="visually-hidden" for="search-input">' + U.esc(t('search.placeholder')) + '</label>' +
            '<input id="search-input" name="q" type="search" autocomplete="off" placeholder="' + U.esc(t('search.placeholder')) + '"></form>' +
          '<div class="search-suggest"><span class="small muted">' + U.esc(t('search.hint')) + ':</span></div>' +
          '<div class="search-results" aria-live="polite"></div>' +
        '</div>' +
      '</div>'
    );
    body.appendChild(frag);
  };

  /* ------------------------------------------------------------------
     Collection card + ornament tile markup
     ------------------------------------------------------------------ */
  var RATIOS = ['4 / 5', '1 / 1', '3 / 4', '4 / 5', '5 / 6', '3 / 4'];
  S.ui.collectionCard = function (c, i) {
    var name = S.loc(c, 'name');
    var media = c.cover
      ? '<img src="' + U.esc(c.cover.src) + '" alt="' + U.esc(c.cover.alt) + '" loading="lazy" decoding="async" width="900" height="900" data-parallax-img>'
      : S.ui.ornamentTile(c);
    var tag = c.cover && D.business.showIllustrativeNotice ? '<span class="illustrative-tag">' + U.esc(t('label.illustrative')) + '</span>' : '';
    var reelBtn = c.reel ? '<button class="coll-reel" type="button" data-play-reel="' + U.esc(c.reel) + '" data-cursor="Play">' + U.playIcon() + 'Reel</button>' : '';
    return '<article class="coll-card" data-reveal style="--ar:' + RATIOS[i % RATIOS.length] + '">' +
      '<a class="coll-link" href="collection.html?c=' + encodeURIComponent(c.slug) + '" data-cursor="Explore">' +
        '<div class="coll-media">' + media + '<span class="coll-index">' + U.pad(i + 1) + '</span>' + tag + '</div>' +
        '<div class="coll-body"><h3>' + U.esc(name) + '</h3><p>' + U.esc(S.loc(c, 'short')) + '</p>' +
        '<span class="link-line">' + U.esc(t('btn.explore')) + U.icon('arrowRight') + '</span></div>' +
      '</a>' + reelBtn +
      S.ui.wishButton('c:' + c.slug, name) +
    '</article>';
  };
  S.ui.ornamentTile = function (c) {
    var name = S.loc(c, 'name');
    return '<div class="ornament-tile tone-' + U.esc(c.tone || 'burgundy') + '" role="img" aria-label="' + U.esc(name) + '">' +
      U.ornamentSVG() + '<span class="ot-letter" aria-hidden="true">' + U.esc((c.name || '?').charAt(0)) + '</span>' +
      '<span class="ot-note">Photography coming soon</span></div>';
  };
  S.ui.wishButton = function (key, name) {
    var on = S.wishlist && S.wishlist.has(key);
    return '<button class="wish-btn" type="button" data-wish="' + U.esc(key) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + U.esc(t('nav.wishlist') + ': ' + name) + '">' + U.icon('heart') + '<span class="burst"></span></button>';
  };

  /* ------------------------------------------------------------------
     Product card markup
     ------------------------------------------------------------------ */
  S.ui.productCard = function (p) {
    var name = S.loc(p, 'name');
    var c = U.collection(p.collection);
    var img1 = p.images[0], img2 = p.images[1];
    var href = 'product.html?id=' + encodeURIComponent(p.id);
    var rent = p.enquiry.indexOf('rent') > -1;
    return '<article class="product-card" data-reveal data-product="' + U.esc(p.id) + '">' +
      '<div class="product-media">' +
        '<a class="product-media-link" href="' + href + '" data-cursor="View" aria-label="' + U.esc(name) + '">' +
          '<img class="img-primary" src="' + U.esc(img1.src) + '" alt="' + U.esc(img1.alt) + '" loading="lazy" decoding="async" width="627" height="627">' +
          (img2 ? '<img class="img-secondary" src="' + U.esc(img2.src) + '" alt="" loading="lazy" decoding="async" width="627" height="627">' : '') +
        '</a>' +
        (p.illustrative && D.business.showIllustrativeNotice ? '<span class="illustrative-tag">' + U.esc(t('label.illustrative')) + '</span>' : '') +
        S.ui.wishButton('p:' + p.id, name) +
        '<div class="product-quick"><button type="button" data-quick-view="' + U.esc(p.id) + '">' + U.esc(t('btn.quickView')) + '</button></div>' +
      '</div>' +
      '<div class="product-info">' +
        '<p class="product-cat">' + U.esc(c ? S.loc(c, 'name') : '') + '</p>' +
        '<h3 class="product-name"><a href="' + href + '">' + U.esc(name) + '</a></h3>' +
        '<p class="product-price">' + U.esc(t('label.enquirePrice')) + '</p>' +
        '<div class="product-links">' +
          '<a class="link-line" href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'buy'))) + '" target="_blank" rel="noopener">' + U.esc(t('btn.enquireWhatsapp')) + '</a>' +
          (rent ? '<a class="link-line" href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'rent'))) + '" target="_blank" rel="noopener">' + U.esc(t('btn.enquireRental')) + '</a>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  };

  /* ------------------------------------------------------------------
     Reel card markup
     ------------------------------------------------------------------ */
  var TONES = ['burgundy', 'wine', 'emerald', 'maroon'];
  S.ui.reelCard = function (id, index) {
    var meta = (D.reelMeta && D.reelMeta[id]) || {};
    var title = S.loc(meta, 'title') || t('reel.archive');
    var catObj = (D.reelCategories || []).find(function (c) { return c.slug === (meta.category || 'archive'); });
    var num = U.pad(index + 1, 3);
    var visual = meta.poster
      ? '<img src="' + U.esc(meta.poster) + '" alt="" loading="lazy" decoding="async">'
      : U.ornamentSVG();
    return '<article class="reel-card" data-reveal>' +
      '<button class="reel-btn" type="button" data-play-reel="' + U.esc(id) + '" data-cursor="Play" aria-label="' + U.esc('Play reel ' + (index + 1) + ': ' + title) + '">' +
        '<div class="reel-visual tone-' + TONES[index % TONES.length] + '">' + visual +
          '<span class="reel-num">No. ' + num + '</span>' +
          U.icon('instagram', 'reel-ig') +
          '<span class="play-btn">' + U.playIcon() + '</span>' +
          (meta.title ? '<span class="reel-title-in">' + U.esc(title) + '</span>' : '') +
        '</div>' +
        '<div class="reel-meta"><span class="reel-cat">' + U.esc(catObj ? S.loc(catObj, 'name') : '') + '</span>' +
        (meta.title ? '' : '<span class="reel-h">' + U.esc(t('reel.archive')) + ' · ' + num + '</span>') + '</div>' +
      '</button>' +
    '</article>';
  };
})();
