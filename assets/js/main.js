/* =====================================================================
   main.js — boots the site. Every module is started inside safe() so
   one failure never blocks the rest of the page.
   Also contains: preloader, custom cursor, lookbook hotspots, FAQ
   accordion, wishlist page and business-info bindings.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var t = S.t;
  var D = S.data;
  var root = document.documentElement;

  function safe(name, fn) {
    try { fn(); } catch (e) { console.warn('[SAAJ] ' + name + ' failed:', e); }
  }

  /* ------------------------------------------------------------------
     Intro (preloader) — once per browser session, skippable
     ------------------------------------------------------------------ */
  var introDone = false, introQueue = [];
  S.whenIntroDone = function (fn) { if (introDone) fn(); else introQueue.push(fn); };
  function markIntroDone() {
    if (introDone) return;
    introDone = true;
    introQueue.splice(0).forEach(function (fn) { safe('intro callback', fn); });
  }
  function initPreloader() {
    var pl = U.$('#preloader');
    if (!pl || !root.classList.contains('show-intro')) { if (pl) pl.remove(); markIntroDone(); return; }
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      try { sessionStorage.setItem('saaj-intro', '1'); } catch (e) { /* ignore */ }
      pl.classList.add('is-done');
      setTimeout(markIntroDone, 250);
      setTimeout(function () { root.classList.remove('show-intro'); pl.remove(); if (S.anim) S.anim.refresh(); }, 800);
    }
    var skip = pl.querySelector('.preloader-skip');
    if (skip) skip.addEventListener('click', finish);
    document.addEventListener('keydown', function onKey(e) { if (e.key === 'Escape') { finish(); document.removeEventListener('keydown', onKey); } });
    setTimeout(finish, 2000);
  }

  /* ------------------------------------------------------------------
     Custom cursor (desktop, fine pointer, motion allowed)
     ------------------------------------------------------------------ */
  function initCursor() {
    if (!U.finePointer() || root.classList.contains('no-motion') || U.isLite()) return;
    var dot = U.$('.cursor-dot'), ring = U.$('.cursor-ring');
    if (!dot || !ring) return;
    var label = ring.querySelector('.cursor-label');
    var mx = -100, my = -100, rx = -100, ry = -100, running = false;
    function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = 'translate(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px)';
      if (Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2) requestAnimationFrame(loop); else running = false;
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      root.classList.add('has-cursor');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('mouseleave', function () { root.classList.remove('has-cursor'); });
    document.addEventListener('mouseover', function (e) {
      var el = e.target;
      var labelled = el.closest('[data-cursor]');
      var text = el.closest('input, textarea, select, [contenteditable]');
      var inter = el.closest('a, button, [role="button"], label, summary');
      ring.classList.toggle('is-text', !!text); dot.classList.toggle('is-text', !!text);
      if (labelled && !text) {
        label.textContent = labelled.getAttribute('data-cursor');
        ring.classList.add('is-label'); dot.classList.add('is-label'); ring.classList.remove('is-hover');
      } else {
        ring.classList.remove('is-label'); dot.classList.remove('is-label');
        ring.classList.toggle('is-hover', !!inter && !text);
      }
    });
  }

  /* ------------------------------------------------------------------
     Lookbook — hotspots positioned for object-fit: cover at any size
     ------------------------------------------------------------------ */
  var lookModal;
  function placeHotspots(scene, look) {
    var img = scene.querySelector('img');
    var w = scene.clientWidth, h = scene.clientHeight;
    var s = Math.max(w / look.width, h / look.height);
    var dw = look.width * s, dh = look.height * s;
    var ox = (w - dw) * (look.focus.x / 100), oy = (h - dh) * (look.focus.y / 100);
    U.$$('.hotspot', scene).forEach(function (b, i) {
      var hs = look.hotspots[i];
      var x = ox + dw * hs.x / 100, y = oy + dh * hs.y / 100;
      var inside = x > 16 && x < w - 16 && y > 16 && y < h - 16;
      b.style.left = x + 'px'; b.style.top = y + 'px';
      b.hidden = !inside;
      b.classList.toggle('flip', x > w * 0.7);
    });
    void img;
  }
  function openLook(look, hs, btn, scene) {
    var p = U.product(hs.product);
    if (!p) return;
    if (!lookModal) lookModal = new S.Modal({ className: 'modal--drawer', label: 'Lookbook item' });
    lookModal.onClose = function () {
      scene.classList.remove('is-dimmed');
      U.$$('.hotspot', scene).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    };
    scene.classList.add('is-dimmed');
    btn.setAttribute('aria-expanded', 'true');
    var c = U.collection(p.collection);
    var name = S.loc(p, 'name');
    lookModal.open(
      '<div class="media drawer-media"><img src="' + U.esc(p.images[0].src) + '" alt="' + U.esc(p.images[0].alt) + '" width="627" height="627">' +
        (p.illustrative && D.business.showIllustrativeNotice ? '<span class="illustrative-tag">' + U.esc(t('label.illustrative')) + '</span>' : '') + '</div>' +
      '<div class="drawer-body">' +
        '<p class="label">' + U.esc(S.loc(look, 'title')) + ' · ' + U.esc(hs.label) + '</p>' +
        '<h2>' + U.esc(name) + '</h2>' +
        '<p class="product-cat">' + U.esc(c ? S.loc(c, 'name') : '') + '</p>' +
        '<p class="muted">' + U.esc(S.loc(p, 'description')) + '</p>' +
        '<ul class="detail-list">' + (p.details || []).map(function (d) { return '<li>' + U.esc(d) + '</li>'; }).join('') + '</ul>' +
        '<p class="qv-price">' + U.esc(t('label.enquirePrice')) + '</p>' +
        '<div class="pd-actions">' +
          '<a class="btn btn--block" href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'buy'))) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + U.esc(t('btn.enquireWhatsapp')) + '</a>' +
          (p.enquiry.indexOf('rent') > -1 ? '<a class="btn btn--ghost btn--block" href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'rent'))) + '" target="_blank" rel="noopener">' + U.esc(t('btn.enquireRental')) + '</a>' : '') +
        '</div>' +
        '<div class="btn-row">' + S.ui.wishButton('p:' + p.id, name) + '<a class="link-line" href="product.html?id=' + encodeURIComponent(p.id) + '">' + U.esc(t('btn.viewDetails')) + U.icon('arrowRight') + '</a></div>' +
      '</div>', name);
    S.wishlist.updateUI();
  }
  function initLookbook() {
    var looks = D.lookbook || [];
    U.$$('[data-look]').forEach(function (scene) {
      var look = looks.find(function (l) { return l.id === scene.getAttribute('data-look'); });
      if (!look) return;
      var priority = scene.hasAttribute('data-look-priority');
      scene.insertAdjacentHTML('afterbegin',
        '<img src="' + U.esc(look.image) + '" alt="' + U.esc(look.alt) + '" width="' + look.width + '" height="' + look.height + '" ' + (priority ? '' : 'loading="lazy" ') + 'decoding="async" style="object-position:' + look.focus.x + '% ' + look.focus.y + '%">');
      look.hotspots.forEach(function (hs, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'hotspot';
        b.setAttribute('aria-expanded', 'false');
        b.setAttribute('aria-label', hs.label + ' — view details');
        b.innerHTML = '<span class="hs-label">' + U.esc(hs.label) + '</span>';
        b.addEventListener('click', function () { openLook(look, hs, b, scene); });
        scene.appendChild(b);
        void i;
      });
      var place = function () { placeHotspots(scene, look); };
      place();
      window.addEventListener('resize', U.debounce(place, 120));
      if ('ResizeObserver' in window) new ResizeObserver(place).observe(scene);
    });
  }

  /* ------------------------------------------------------------------
     FAQ — rendered from faq-data.js, accessible accordion
     ------------------------------------------------------------------ */
  function initFaq() {
    var navEl = U.$('[data-faq-nav]');
    var n = 0;
    U.$$('[data-faq]').forEach(function (mount) {
      if (!D.faq) return;
      var only = mount.getAttribute('data-faq-group');
      var groups = D.faq.filter(function (g) { return !only || g.group === only; });
      mount.innerHTML = groups.map(function (g, gi) {
        var head = only ? '' : '<h2 id="faq-g' + gi + '" data-reveal>' + U.esc(S.loc(g, 'group')) + '</h2>';
        return '<section class="faq-group"' + (only ? ' aria-label="' + U.esc(g.group) + '"' : ' aria-labelledby="faq-g' + gi + '"') + '>' + head + '<div class="accordion">' +
          g.items.map(function (it) {
            n++;
            return '<div class="acc-item" data-reveal><h3><button class="acc-btn" type="button" aria-expanded="false" aria-controls="faq-p' + n + '" id="faq-b' + n + '">' +
              U.esc(S.loc(it, 'q')) + '<span class="acc-icon" aria-hidden="true"></span></button></h3>' +
              '<div class="acc-panel" id="faq-p' + n + '" role="region" aria-labelledby="faq-b' + n + '"><div><p>' + U.esc(S.loc(it, 'a')) + '</p></div></div></div>';
          }).join('') + '</div></section>';
      }).join('');
      if (only) return;
      if (navEl) navEl.innerHTML = D.faq.map(function (g, gi) { return '<a href="#faq-g' + gi + '">' + U.esc(S.loc(g, 'group')) + U.icon('arrowRight') + '</a>'; }).join('');
      var ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: [].concat.apply([], D.faq.map(function (g) { return g.items; })).map(function (it) {
          return { '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } };
        })
      });
      document.head.appendChild(ld);
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.acc-btn');
      if (!b) return;
      var panel = document.getElementById(b.getAttribute('aria-controls'));
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      if (panel) panel.classList.toggle('is-open', open);
      setTimeout(function () { if (S.anim) S.anim.refresh(); }, 600);
    });
  }

  /* ------------------------------------------------------------------
     Wishlist page
     ------------------------------------------------------------------ */
  function initWishlistPage() {
    var mount = U.$('[data-wishlist-page]');
    if (!mount) return;
    function render() {
      var items = S.wishlist.resolve();
      var prods = items.filter(function (i) { return i.type === 'product'; }).map(function (i) { return i.item; });
      var colls = items.filter(function (i) { return i.type === 'collection'; }).map(function (i) { return i.item; });
      if (!items.length) {
        mount.innerHTML = '<div class="empty-state">' + U.icon('heart', 'es-icon') + '<h2 class="h3">' + U.esc(t('wish.emptyTitle')) + '</h2><p>' + U.esc(t('wish.empty')) + '</p>' +
          '<div class="btn-row" style="justify-content:center"><a class="btn" href="collections.html">' + U.esc(t('btn.exploreCollections')) + '</a><a class="btn btn--ghost" href="bridal.html">' + U.esc(t('btn.exploreBridal')) + '</a></div></div>';
        return;
      }
      var names = prods.map(function (p) { return p.name; }).concat(colls.map(function (c) { return c.name + ' (collection)'; }));
      mount.innerHTML =
        '<div class="wish-toolbar"><p class="muted">' + items.length + (items.length === 1 ? ' item' : ' items') + ' saved on this device</p>' +
          '<div class="btn-row"><a class="btn btn--whatsapp" href="' + U.esc(S.wa.link(S.wa.msg.wishlist(names))) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + U.esc(t('wish.share')) + '</a>' +
          '<button class="btn btn--ghost" type="button" data-wish-clear>' + U.icon('trash') + U.esc(t('btn.clear')) + '</button></div></div>' +
        (prods.length ? '<section class="wish-section"><h2>' + U.esc(t('search.products')) + '</h2><div class="product-grid product-grid--4">' + prods.map(S.ui.productCard).join('') + '</div></section>' : '') +
        (colls.length ? '<section class="wish-section"><h2>' + U.esc(t('search.collections')) + '</h2><div class="coll-masonry">' + colls.map(S.ui.collectionCard).join('') + '</div></section>' : '');
      S.wishlist.updateUI();
    }
    mount.addEventListener('click', function (e) {
      if (e.target.closest('[data-wish-clear]') && window.confirm('Remove everything from your wishlist?')) S.wishlist.clear();
    });
    S.wishlist.onChange(function () { setTimeout(render, 350); });
    render();
  }

  /* ------------------------------------------------------------------
     Business info bindings: data-biz-href / data-biz-text
     ------------------------------------------------------------------ */
  function bindBusiness() {
    var b = D.business || {};
    var hrefs = {
      whatsapp: S.wa.link(S.wa.msg.general()),
      rentalWhatsapp: S.wa.link('Hello Saaj Jewellery,\n\nI would like to enquire about jewellery rentals.'),
      tel: 'tel:' + b.phoneE164,
      maps: b.mapsUrl,
      instagram: b.instagram && b.instagram.profile,
      reels: b.instagram && b.instagram.reels
    };
    var texts = {
      phone: b.phoneDisplay,
      instagramHandle: '@' + (b.instagram && b.instagram.username),
      address: [b.address.locality, b.address.city].join(', ') + ', ' + b.address.region + ' – ' + b.address.postalCode
    };
    U.$$('[data-biz-href]').forEach(function (el) { var v = hrefs[el.getAttribute('data-biz-href')]; if (v) el.setAttribute('href', v); });
    U.$$('[data-biz-text]').forEach(function (el) { var v = texts[el.getAttribute('data-biz-text')]; if (v) el.textContent = v; });
    U.$$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    /* Optional verified Google Maps embed */
    U.$$('[data-map]').forEach(function (el) {
      if (!b.mapsEmbedUrl) return;
      el.outerHTML = '<div class="map-frame"><iframe src="' + U.esc(b.mapsEmbedUrl) + '" title="Map to SAAJ Jewellery, Wagholi" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>';
    });
    /* Hide illustrative notices if switched off */
    if (!b.showIllustrativeNotice) U.$$('[data-illustrative-note]').forEach(function (el) { el.hidden = true; });
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function boot() {
    safe('i18n', function () { S.applyI18n(document); });
    safe('header', S.ui.renderHeader);
    safe('footer', S.ui.renderFooter);
    safe('globals', S.ui.renderGlobals);
    safe('business', bindBusiness);
    safe('wishlist', S.wishlist.init);
    safe('collections', S.collections.init);
    safe('reels', S.reels.init);
    safe('product', S.product.init);
    safe('forms', S.forms.init);
    safe('lookbook', initLookbook);
    safe('faq', initFaq);
    safe('wishlist page', initWishlistPage);
    safe('smooth scroll', S.smooth.init);
    safe('animations', S.anim.init);
    safe('sliders', S.sliders.init);
    safe('navigation', S.nav.init);
    safe('search', S.search.init);
    safe('lightbox', S.lightbox.init);
    safe('cursor', initCursor);
    safe('preloader', initPreloader);
    root.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
