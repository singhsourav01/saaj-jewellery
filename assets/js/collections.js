/* =====================================================================
   collections.js — collection grids, occasion carousel, featured
   products and the filterable product browser (search, collection,
   occasion, buy/rent enquiry filters, sort, load more, empty state).
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var t = S.t;
  var D = S.data;

  /* ---------------- Collection grid: <div data-coll-grid data-limit="12"> ---------------- */
  function renderCollectionGrids() {
    U.$$('[data-coll-grid]').forEach(function (el) {
      var limit = parseInt(el.getAttribute('data-limit'), 10) || 999;
      var which = el.getAttribute('data-coll-grid');
      var list = which === 'proposed'
        ? (D.collections || []).filter(function (c) { return !c.confirmed; })
        : U.visibleCollections();
      el.innerHTML = list.slice(0, limit).map(S.ui.collectionCard).join('');
    });
  }

  /* ---------------- Occasions carousel: <div data-occasions> ---------------- */
  function renderOccasions() {
    U.$$('[data-occasions]').forEach(function (el) {
      el.innerHTML = U.visibleOccasions().map(function (o, i) {
        return '<div class="swiper-slide occ-card"><a href="collections.html?occasion=' + encodeURIComponent(o.slug) + '" data-cursor="Drag">' +
          '<div class="occ-media"><img src="' + U.esc(o.image) + '" alt="' + U.esc(o.alt || '') + '" loading="lazy" decoding="async" width="600" height="800"></div>' +
          '<div class="occ-caption"><h3>' + U.esc(S.loc(o, 'name')) + '</h3><span>' + U.pad(i + 1) + '</span></div></a></div>';
      }).join('');
    });
  }

  /* ---------------- Simple product grids: <div data-product-grid="featured|collection:slug|occasion:slug" data-limit> ---------------- */
  function renderProductGrids() {
    U.$$('[data-product-grid]').forEach(function (el) {
      var spec = el.getAttribute('data-product-grid');
      var limit = parseInt(el.getAttribute('data-limit'), 10) || 999;
      var exclude = el.getAttribute('data-exclude');
      var list = (D.products || []).filter(function (p) {
        if (p.id === exclude) return false;
        if (spec === 'featured') return p.featured;
        if (spec.indexOf('collection:') === 0) return p.collection === spec.slice(11);
        if (spec.indexOf('occasion:') === 0) return p.occasions.indexOf(spec.slice(9)) > -1;
        return true;
      });
      el.innerHTML = list.slice(0, limit).map(S.ui.productCard).join('');
      if (!list.length && el.hasAttribute('data-hide-empty')) { var sec = el.closest('section'); if (sec) sec.hidden = true; }
    });
  }

  /* ---------------- Product browser ---------------- */
  function Browser(el) {
    this.el = el;
    this.fixedCollection = el.getAttribute('data-collection') || null;
    this.pageSize = parseInt(el.getAttribute('data-page-size'), 10) || 9;
    this.state = {
      q: U.param('q') || '',
      collection: this.fixedCollection || U.param('c') || 'all',
      occasion: U.param('occasion') || 'all',
      enquiry: U.param('enquiry') || 'all',
      sort: 'featured',
      shown: this.pageSize
    };
    this.render();
  }
  Browser.prototype.render = function () {
    var self = this, st = this.state;
    var colls = U.visibleCollections().filter(function (c) { return (D.products || []).some(function (p) { return p.collection === c.slug; }); });
    var occs = U.visibleOccasions();
    var chips = function (group, items, current) {
      return '<div class="chip-row">' + items.map(function (it) {
        return '<button class="chip" type="button" data-filter="' + group + '" data-value="' + U.esc(it.value) + '" aria-pressed="' + (current === it.value) + '">' + U.esc(it.label) + '</button>';
      }).join('') + '</div>';
    };
    var all = { value: 'all', label: t('filter.all') };
    this.el.innerHTML =
      '<div class="browser-bar"><div class="container">' +
        '<div class="browser-bar-inner">' +
          '<label class="browser-search">' + U.icon('search') + '<span class="visually-hidden">' + U.esc(t('filter.search')) + '</span>' +
            '<input type="search" data-browser-q placeholder="' + U.esc(t('filter.search')) + '" value="' + U.esc(st.q) + '"></label>' +
          '<button class="browser-toggle" type="button" aria-expanded="false" aria-controls="filter-panel">' + U.icon('filter') + U.esc(t('filter.collection')) + ' & ' + U.esc(t('filter.occasion')) + ' <span class="count" data-filter-count hidden>0</span></button>' +
          '<label class="browser-sort">' + U.esc(t('filter.sort')) + '<select data-browser-sort>' +
            ['featured', 'az', 'za', 'collection'].map(function (k) { return '<option value="' + k + '"' + (st.sort === k ? ' selected' : '') + '>' + U.esc(t('sort.' + k)) + '</option>'; }).join('') +
          '</select></label>' +
        '</div>' +
        '<div class="filter-panel" id="filter-panel"><div><div class="filter-groups">' +
          (this.fixedCollection ? '' : '<div class="filter-group"><fieldset><legend>' + U.esc(t('filter.collection')) + '</legend>' +
            chips('collection', [all].concat(colls.map(function (c) { return { value: c.slug, label: S.loc(c, 'name') }; })), st.collection) + '</fieldset></div>') +
          '<div class="filter-group"><fieldset><legend>' + U.esc(t('filter.occasion')) + '</legend>' +
            chips('occasion', [all].concat(occs.map(function (o) { return { value: o.slug, label: S.loc(o, 'name') }; })), st.occasion) + '</fieldset></div>' +
          '<div class="filter-group"><fieldset><legend>' + U.esc(t('filter.enquiry')) + '</legend>' +
            chips('enquiry', [all, { value: 'buy', label: t('filter.buy') }, { value: 'rent', label: t('filter.rent') }], st.enquiry) + '</fieldset></div>' +
        '</div><div class="filter-actions"><button class="link-line" type="button" data-filter-reset>' + U.esc(t('filter.reset')) + '</button></div></div></div>' +
      '</div></div>' +
      '<div class="container"><p class="browser-result" aria-live="polite" data-browser-result></p>' +
      '<div class="product-grid" data-browser-grid style="margin-top:1.6rem"></div>' +
      '<div class="load-more-wrap" data-browser-more></div></div>';

    var panel = this.el.querySelector('.filter-panel');
    var toggle = this.el.querySelector('.browser-toggle');
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
    });
    if (st.collection !== 'all' && !this.fixedCollection || st.occasion !== 'all' || st.enquiry !== 'all') toggle.click();

    this.el.querySelector('[data-browser-q]').addEventListener('input', U.debounce(function (e) { st.q = e.target.value; st.shown = self.pageSize; self.update(); }, 120));
    this.el.querySelector('[data-browser-sort]').addEventListener('change', function (e) { st.sort = e.target.value; self.update(); });
    this.el.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-filter]');
      if (chip) {
        st[chip.getAttribute('data-filter')] = chip.getAttribute('data-value');
        st.shown = self.pageSize;
        U.$$('[data-filter="' + chip.getAttribute('data-filter') + '"]', self.el).forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        self.update();
      }
      if (e.target.closest('[data-filter-reset]')) {
        st.q = ''; st.occasion = 'all'; st.enquiry = 'all'; if (!self.fixedCollection) st.collection = 'all';
        st.shown = self.pageSize;
        self.el.querySelector('[data-browser-q]').value = '';
        U.$$('[data-filter]', self.el).forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-value') === 'all')); });
        self.update();
      }
      if (e.target.closest('[data-load-more]')) { st.shown += self.pageSize; self.update(true); }
    });
    this.update();
  };
  Browser.prototype.filtered = function () {
    var st = this.state;
    var q = st.q.trim().toLowerCase();
    var list = (D.products || []).filter(function (p) {
      if (st.collection !== 'all' && p.collection !== st.collection) return false;
      if (st.occasion !== 'all' && p.occasions.indexOf(st.occasion) < 0) return false;
      if (st.enquiry !== 'all' && p.enquiry.indexOf(st.enquiry) < 0) return false;
      if (q) {
        var c = U.collection(p.collection) || {};
        var hay = [p.name, p.name_mr, c.name, c.name_mr, p.description, (p.details || []).join(' ')].join(' ').toLowerCase();
        if (!q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; })) return false;
      }
      return true;
    });
    var order = (D.products || []).map(function (p) { return p.id; });
    var byName = function (a, b) { return S.loc(a, 'name').localeCompare(S.loc(b, 'name')); };
    if (st.sort === 'az') list.sort(byName);
    else if (st.sort === 'za') list.sort(function (a, b) { return byName(b, a); });
    else if (st.sort === 'collection') list.sort(function (a, b) { return a.collection.localeCompare(b.collection) || byName(a, b); });
    else list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || order.indexOf(a.id) - order.indexOf(b.id); });
    return list;
  };
  Browser.prototype.update = function (appendOnly) {
    var st = this.state;
    var list = this.filtered();
    var grid = this.el.querySelector('[data-browser-grid]');
    var more = this.el.querySelector('[data-browser-more]');
    var result = this.el.querySelector('[data-browser-result]');
    var shown = list.slice(0, st.shown);
    var active = (st.collection !== 'all' && !this.fixedCollection ? 1 : 0) + (st.occasion !== 'all' ? 1 : 0) + (st.enquiry !== 'all' ? 1 : 0);
    var cnt = this.el.querySelector('[data-filter-count]');
    cnt.hidden = !active; cnt.textContent = active;

    result.textContent = list.length ? (shown.length + ' / ' + list.length) : '';
    if (!list.length) {
      grid.innerHTML = '';
      var c = this.fixedCollection && U.collection(this.fixedCollection);
      more.innerHTML = '<div class="empty-state">' + U.ornamentSVG('es-icon') +
        '<h3>' + U.esc(t('filter.empty')) + '</h3><p>' + U.esc(t('filter.emptyText')) + '</p>' +
        '<div class="btn-row" style="justify-content:center">' +
          '<a class="btn btn--whatsapp" href="' + U.esc(S.wa.link(c ? S.wa.msg.collection(c) : S.wa.msg.general())) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + U.esc(t('btn.enquireWhatsapp')) + '</a>' +
          (c && c.reel ? '<button class="btn btn--ghost" type="button" data-play-reel="' + U.esc(c.reel) + '">' + U.icon('play') + U.esc(t('btn.watchReel')) + '</button>' : '') +
          (active || st.q ? '<button class="btn btn--ghost" type="button" data-filter-reset>' + U.esc(t('filter.reset')) + '</button>' : '') +
        '</div></div>';
      return;
    }
    var start = appendOnly ? grid.children.length : 0;
    if (!appendOnly) grid.innerHTML = '';
    grid.insertAdjacentHTML('beforeend', shown.slice(start).map(S.ui.productCard).join(''));
    more.innerHTML = shown.length < list.length
      ? '<div class="progress-line"><i style="transform:scaleX(' + (shown.length / list.length) + ')"></i></div><button class="btn btn--ghost" type="button" data-load-more data-magnetic>' + U.esc(t('btn.loadMore')) + '</button>'
      : (list.length > this.pageSize ? '<div class="progress-line"><i></i></div>' : '');
    if (S.anim) S.anim.bind(grid);
    if (S.wishlist) S.wishlist.updateUI();
    if (S.anim && S.anim.refresh) S.anim.refresh();
  };

  /* ---------------- Collection page (collection.html?c=slug) ---------------- */
  function initCollectionPage() {
    var mount = U.$('[data-collection-page]');
    if (!mount) return;
    var slug = U.param('c');
    var c = slug && U.collection(slug);
    if (!c || (!c.confirmed && !D.business.showProposedCategories)) {
      mount.innerHTML = '<section class="page-hero page-hero--dark"><div class="container"><p class="label">' + U.esc(t('nav.collections')) + '</p>' +
        '<h1>Collection not found</h1><p class="lead">This collection may have moved. Explore all collections instead.</p>' +
        '<p style="margin-top:2rem"><a class="btn btn--ivory" href="collections.html">' + U.esc(t('nav.viewAll')) + '</a></p></div></section>';
      return;
    }
    var name = S.loc(c, 'name');
    document.title = name + ' | SAAJ Jewellery Wagholi, Pune';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', c.description + ' Explore ' + name + ' at Saaj Jewellery, Wagholi, Pune.');
    var count = (D.products || []).filter(function (p) { return p.collection === c.slug; }).length;
    var media = c.cover
      ? '<img src="' + U.esc(c.cover.src) + '" alt="' + U.esc(c.cover.alt) + '" width="900" height="900" fetchpriority="high">' + (D.business.showIllustrativeNotice ? '<span class="illustrative-tag">' + U.esc(t('label.illustrative')) + '</span>' : '')
      : S.ui.ornamentTile(c);
    mount.innerHTML =
      '<section class="coll-hero"><div class="coll-hero-grid">' +
        '<div class="coll-hero-copy on-dark">' +
          '<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">' + U.esc(t('nav.home')) + '</a></li><li><a href="collections.html">' + U.esc(t('nav.collections')) + '</a></li><li aria-current="page">' + U.esc(name) + '</li></ol></nav>' +
          '<h1 data-split>' + U.esc(name) + '</h1>' +
          '<p class="lead">' + U.esc(S.loc(c, 'description')) + '</p>' +
          '<div class="btn-row">' +
            '<a class="btn btn--ivory" data-magnetic href="' + U.esc(S.wa.link(S.wa.msg.collection(c))) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + U.esc(t('btn.enquireWhatsapp')) + '</a>' +
            (c.reel ? '<button class="btn btn--ghost-light" type="button" data-play-reel="' + U.esc(c.reel) + '">' + U.icon('play') + U.esc(t('btn.watchReel')) + '</button>' : '') +
            S.ui.wishButton('c:' + c.slug, name).replace('class="wish-btn"', 'class="wish-btn"') +
          '</div>' +
          '<p class="page-hero-count">' + (count ? count + (count === 1 ? ' piece' : ' pieces') + ' shown online' : 'Designs shared in store &amp; on Instagram') + '</p>' +
        '</div>' +
        '<div class="coll-hero-media" data-clip="left">' + media + '</div>' +
      '</div></section>' +
      '<section class="section--tight" style="padding-top:clamp(2.5rem,5vw,4rem)"><div data-browser data-collection="' + U.esc(c.slug) + '"></div></section>';

    /* Breadcrumb structured data */
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: new URL('index.html', location.href).href },
        { '@type': 'ListItem', position: 2, name: 'Collections', item: new URL('collections.html', location.href).href },
        { '@type': 'ListItem', position: 3, name: c.name }
      ]
    });
    document.head.appendChild(ld);
  }

  S.collections = {
    Browser: Browser,
    init: function () {
      initCollectionPage();
      renderCollectionGrids();
      renderOccasions();
      renderProductGrids();
      U.$$('[data-browser]').forEach(function (el) { new Browser(el); });
    }
  };
})();
