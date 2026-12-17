/* =====================================================================
   product.js — quick view modal + product detail page
   (product.html?id=<product id>)
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var t = S.t;
  var D = S.data;
  var qvModal;

  function enquiryButtons(p, cls) {
    var rent = p.enquiry.indexOf('rent') > -1;
    return '<a class="btn btn--whatsapp ' + (cls || '') + '" data-magnetic href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'buy'))) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + U.esc(t('btn.enquireWhatsapp')) + '</a>' +
      (rent ? '<a class="btn btn--ghost ' + (cls || '') + '" href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'rent'))) + '" target="_blank" rel="noopener">' + U.icon('calendar') + U.esc(t('btn.enquireRental')) + '</a>' : '');
  }
  function illustrativeNote(p) {
    return p.illustrative && D.business.showIllustrativeNotice
      ? '<p class="note">' + U.icon('info') + '<span>' + U.esc(t('label.illustrativeNote')) + '</span></p>' : '';
  }

  /* ---------------- Quick view ---------------- */
  function quickView(id) {
    var p = U.product(id);
    if (!p) return;
    if (!qvModal) qvModal = new S.Modal({ className: 'modal--quickview', label: t('btn.quickView') });
    var c = U.collection(p.collection);
    var name = S.loc(p, 'name');
    var slides = p.images.map(function (im, i) {
      return '<img src="' + U.esc(im.src) + '" alt="' + U.esc(im.alt) + '" width="627" height="627" ' + (i ? 'hidden' : '') + '>';
    }).join('');
    var dots = p.images.length > 1 ? '<div class="qv-dots" style="position:absolute;bottom:1rem;left:0;right:0;display:flex;justify-content:center;gap:.4rem">' +
      p.images.map(function (_, i) { return '<button type="button" class="chip" style="min-height:30px;padding:.2rem .7rem;background:rgba(250,246,238,.85)" data-qv-go="' + i + '" aria-label="Image ' + (i + 1) + '" aria-pressed="' + (i === 0) + '">' + (i + 1) + '</button>'; }).join('') + '</div>' : '';
    var content = qvModal.open(
      '<div class="qv">' +
        '<div class="qv-gallery">' + slides + dots + '</div>' +
        '<div class="qv-body">' +
          '<p class="product-cat">' + U.esc(c ? S.loc(c, 'name') : '') + '</p>' +
          '<h2>' + U.esc(name) + '</h2>' +
          '<p class="qv-price">' + U.esc(t('label.enquirePrice')) + '</p>' +
          '<p class="muted">' + U.esc(S.loc(p, 'description')) + '</p>' +
          '<ul class="detail-list">' + (p.details || []).map(function (d) { return '<li>' + U.esc(d) + '</li>'; }).join('') + '</ul>' +
          '<div class="pd-actions">' + enquiryButtons(p, 'btn--block') + '</div>' +
          '<div class="btn-row">' + S.ui.wishButton('p:' + p.id, name) +
            '<a class="link-line" href="product.html?id=' + encodeURIComponent(p.id) + '">' + U.esc(t('btn.viewDetails')) + U.icon('arrowRight') + '</a></div>' +
          illustrativeNote(p) +
        '</div>' +
      '</div>', name);
    var imgs = U.$$('.qv-gallery img', content);
    var cur = 0;
    function go(i) {
      cur = (i + imgs.length) % imgs.length;
      imgs.forEach(function (im, k) { im.hidden = k !== cur; });
      U.$$('[data-qv-go]', content).forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === cur)); });
    }
    content.addEventListener('click', function (e) { var b = e.target.closest('[data-qv-go]'); if (b) go(+b.getAttribute('data-qv-go')); });
    var gal = content.querySelector('.qv-gallery'), sx = null;
    gal.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    gal.addEventListener('pointerup', function (e) { if (sx !== null && Math.abs(e.clientX - sx) > 40) go(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
    if (window.gsap && S.anim && S.anim.enabled) {
      window.gsap.from(content.querySelectorAll('.qv-body > *'), { opacity: 0, y: 20, stagger: 0.05, duration: 0.8, ease: 'expo.out', delay: 0.15 });
      window.gsap.from(imgs[0], { scale: 1.12, duration: 1.4, ease: 'expo.out' });
    }
    S.wishlist.updateUI();
  }

  /* ---------------- Product detail page ---------------- */
  function initProductPage() {
    var mount = U.$('[data-product-page]');
    if (!mount) return;
    var p = U.product(U.param('id'));
    if (!p) {
      mount.innerHTML = '<section class="container not-found-product"><div class="empty-state">' + U.ornamentSVG('es-icon') +
        '<h1 class="h2">This piece is no longer listed</h1><p>Designs change often. Explore the collections or ask the store on WhatsApp.</p>' +
        '<div class="btn-row" style="justify-content:center"><a class="btn" href="collections.html">' + U.esc(t('nav.viewAll')) + '</a>' +
        '<a class="btn btn--ghost" href="' + U.esc(S.wa.link(S.wa.msg.general())) + '" target="_blank" rel="noopener">' + U.esc(t('btn.whatsappUs')) + '</a></div></div></section>';
      return;
    }
    var c = U.collection(p.collection);
    var name = S.loc(p, 'name');
    document.title = name + ' | SAAJ Jewellery Wagholi, Pune';
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', p.description);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', name + ' | SAAJ Jewellery');

    var reel = p.reel ? S.ui.reelCard(p.reel, D.reelIds.indexOf(p.reel)) : '';
    mount.innerHTML =
      '<div class="container product-page">' +
        '<nav class="breadcrumbs" aria-label="Breadcrumb" style="margin-bottom:2rem"><ol><li><a href="index.html">' + U.esc(t('nav.home')) + '</a></li>' +
          '<li><a href="collections.html">' + U.esc(t('nav.collections')) + '</a></li>' +
          (c ? '<li><a href="collection.html?c=' + encodeURIComponent(c.slug) + '">' + U.esc(S.loc(c, 'name')) + '</a></li>' : '') +
          '<li aria-current="page">' + U.esc(name) + '</li></ol></nav>' +
        '<div class="product-layout">' +
          '<div class="pd-gallery">' +
            '<div class="pd-thumbs" role="list">' + p.images.map(function (im, i) {
              return '<button class="pd-thumb" type="button" role="listitem" data-pd-thumb="' + i + '" aria-current="' + (i === 0) + '" aria-label="View image ' + (i + 1) + '"><img src="' + U.esc(im.src) + '" alt="" width="120" height="150" loading="lazy"></button>';
            }).join('') + '</div>' +
            '<div class="pd-main" data-pd-main tabindex="0" role="button" aria-label="Open image ' + U.esc(name) + ' in full screen">' +
              '<img src="' + U.esc(p.images[0].src) + '" alt="' + U.esc(p.images[0].alt) + '" width="627" height="627" fetchpriority="high">' +
              (p.illustrative && D.business.showIllustrativeNotice ? '<span class="illustrative-tag" style="bottom:auto;top:.75rem">' + U.esc(t('label.illustrative')) + '</span>' : '') +
              '<span class="zoom-hint">' + U.icon('zoom') + 'Zoom</span>' +
            '</div>' +
          '</div>' +
          '<div class="pd-info">' +
            '<p class="label pd-cat">' + (c ? '<a href="collection.html?c=' + encodeURIComponent(c.slug) + '">' + U.esc(S.loc(c, 'name')) + '</a>' : '') + '</p>' +
            '<h1>' + U.esc(name) + '</h1>' +
            '<p class="pd-price">' + U.esc(t('label.enquirePrice')) + '</p>' +
            '<p class="pd-desc">' + U.esc(S.loc(p, 'description')) + '</p>' +
            '<div class="pd-actions">' + enquiryButtons(p, 'btn--block') +
              '<div class="pd-actions-row">' +
                '<button class="wish-btn wish-btn--inline" type="button" data-wish="p:' + U.esc(p.id) + '" aria-pressed="false">' + U.icon('heart') + '<span data-wish-text>' + U.esc(t('nav.wishlist')) + '</span><span class="burst"></span></button>' +
                '<button class="btn btn--ghost" type="button" data-share>' + U.icon('share') + U.esc(t('btn.share')) + '</button>' +
              '</div>' +
            '</div>' +
            illustrativeNote(p) +
            '<div class="pd-section"><h2>' + U.esc(t('product.details')) + '</h2><ul class="detail-list">' +
              (p.details || []).map(function (d) { return '<li>' + U.esc(d) + '</li>'; }).join('') +
              '<li>' + U.esc(p.enquiry.indexOf('rent') > -1 ? t('label.rentable') : t('label.enquirePrice')) + '</li>' +
            '</ul></div>' +
            (reel ? '<div class="pd-section"><h2>' + U.esc(t('product.reel')) + '</h2><div class="pd-reel">' + reel + '<p class="muted small">' + U.esc(t('reel.signin')) + '</p></div></div>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<section class="section"><div class="container"><div class="section-head section-head--split"><div><p class="label">' + U.esc(t('edit.label')) + '</p><h2 class="h2" data-split>' + U.esc(t('product.related')) + '</h2></div></div>' +
        '<div class="product-grid product-grid--4" data-related></div></div></section>' +
      '<div class="sticky-enquiry" data-sticky-enquiry>' +
        '<a class="btn" href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'buy'))) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + U.esc(t('btn.enquireWhatsapp')) + '</a>' +
        (p.enquiry.indexOf('rent') > -1 ? '<a class="btn btn--ghost" href="' + U.esc(S.wa.link(S.wa.msg.product(p, 'rent'))) + '" target="_blank" rel="noopener">' + U.esc(t('btn.enquireRental')) + '</a>' : '') +
      '</div>';

    /* Related: same collection first, then shared occasions */
    var related = (D.products || []).filter(function (x) { return x.id !== p.id; }).map(function (x) {
      var score = (x.collection === p.collection ? 3 : 0) + x.occasions.filter(function (o) { return p.occasions.indexOf(o) > -1; }).length;
      return { x: x, s: score };
    }).sort(function (a, b) { return b.s - a.s; }).slice(0, 4).map(function (o) { return o.x; });
    mount.querySelector('[data-related]').innerHTML = related.map(S.ui.productCard).join('');

    /* Gallery: thumbnails, hover zoom (desktop), lightbox on click */
    var main = mount.querySelector('[data-pd-main]');
    var mainImg = main.querySelector('img');
    var cur = 0;
    mount.addEventListener('click', function (e) {
      var th = e.target.closest('[data-pd-thumb]');
      if (th) {
        cur = +th.getAttribute('data-pd-thumb');
        mainImg.style.opacity = 0;
        setTimeout(function () { mainImg.src = p.images[cur].src; mainImg.alt = p.images[cur].alt; mainImg.style.opacity = 1; }, 200);
        U.$$('[data-pd-thumb]', mount).forEach(function (b) { b.setAttribute('aria-current', String(b === th)); });
      }
    });
    function openLb() { S.lightbox.open(p.images.map(function (im) { return { src: im.src, alt: im.alt }; }), cur); }
    main.addEventListener('click', openLb);
    main.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); } });
    if (U.finePointer()) {
      main.addEventListener('pointermove', function (e) {
        var r = main.getBoundingClientRect();
        main.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%');
        main.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%');
        main.classList.add('is-zooming');
      });
      main.addEventListener('pointerleave', function () { main.classList.remove('is-zooming'); });
    }

    /* Sticky mobile enquiry bar appears after the main buttons scroll away */
    var bar = mount.querySelector('[data-sticky-enquiry]');
    var actions = mount.querySelector('.pd-actions');
    document.body.classList.add('has-sticky-bar');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { bar.classList.toggle('is-visible', !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe(actions);
    }

    /* Product structured data — no price, no availability claims */
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify([{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: new URL('index.html', location.href).href },
        { '@type': 'ListItem', position: 2, name: 'Collections', item: new URL('collections.html', location.href).href },
        c ? { '@type': 'ListItem', position: 3, name: c.name, item: new URL('collection.html?c=' + c.slug, location.href).href } : null,
        { '@type': 'ListItem', position: c ? 4 : 3, name: p.name }
      ].filter(Boolean)
    }]);
    document.head.appendChild(ld);
  }

  /* ---------------- Share (Web Share API → copy-link fallback) ---------------- */
  S.share = function (data) {
    data = data || { title: document.title, url: location.href };
    if (navigator.share) {
      navigator.share(data).catch(function () { /* user cancelled */ });
      return;
    }
    var url = data.url;
    var done = function () { S.toast(t('copied')); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { window.prompt('Copy this link:', url); }
      ta.remove();
    }
  };

  S.product = {
    quickView: quickView,
    init: function () {
      initProductPage();
      document.addEventListener('click', function (e) {
        var q = e.target.closest('[data-quick-view]');
        if (q) { e.preventDefault(); quickView(q.getAttribute('data-quick-view')); }
        var sh = e.target.closest('[data-share]');
        if (sh) {
          e.preventDefault();
          var url = sh.getAttribute('data-share-url');
          S.share({ title: document.title, text: sh.getAttribute('data-share-text') || document.title, url: url || location.href });
        }
      });
    }
  };
})();
