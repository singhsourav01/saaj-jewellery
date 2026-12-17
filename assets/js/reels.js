/* =====================================================================
   reels.js — Instagram reel gallery + player
   ---------------------------------------------------------------------
   Mode A (local video): if SAAJ.data.reelMeta[id].video is set, a
     native <video> player is used (controls, audio, fullscreen,
     original aspect ratio with object-fit: contain).
   Mode B (Instagram embed): the official embed is loaded ONLY when a
     reel is opened. One player at a time; it is removed on close.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var t = S.t;
  var D = S.data;
  var PAGE = 12;
  var modal, current = -1, loadTimer;

  function ids() { return D.reelIds || []; }
  function meta(id) { return (D.reelMeta && D.reelMeta[id]) || {}; }
  function catOf(id) { var m = meta(id); return m.category || 'archive'; }
  function igUrl(id) { return 'https://www.instagram.com/reel/' + encodeURIComponent(id) + '/'; }

  /* ---------------- Single-player policy for local videos ---------------- */
  function pauseAllExcept(except) {
    U.$$('video').forEach(function (v) { if (v !== except && !v.paused) v.pause(); });
  }
  document.addEventListener('play', function (e) { if (e.target.tagName === 'VIDEO') pauseAllExcept(e.target); }, true);
  document.addEventListener('visibilitychange', function () { if (document.hidden) pauseAllExcept(null); });

  /* ---------------- Player modal ---------------- */
  function open(id) {
    var i = ids().indexOf(id);
    if (i < 0) { window.open(igUrl(id), '_blank', 'noopener'); return; }
    show(i);
  }
  function show(i) {
    var list = ids();
    if (!list.length) return;
    current = (i + list.length) % list.length;
    var id = list[current];
    var m = meta(id);
    var title = S.loc(m, 'title') || t('reel.archive');
    var catObj = (D.reelCategories || []).find(function (c) { return c.slug === catOf(id); });
    if (!modal) {
      modal = new S.Modal({ className: 'modal--reel', label: 'Reel player', onClose: function () { clearTimeout(loadTimer); var f = modal.content.querySelector('.reel-frame'); if (f) f.innerHTML = ''; } });
      modal.el.addEventListener('keydown', function (e) {
        if (e.target.closest('input')) return;
        if (e.key === 'ArrowRight') show(current + 1);
        if (e.key === 'ArrowLeft') show(current - 1);
      });
    }
    var player = m.video
      ? '<video controls playsinline preload="metadata"' + (m.poster ? ' poster="' + U.esc(m.poster) + '"' : '') + ' aria-label="' + U.esc(title) + '"><source src="' + U.esc(m.video) + '"' + (/\.webm$/i.test(m.video) ? ' type="video/webm"' : ' type="video/mp4"') + '>' +
          (m.captions ? '<track kind="captions" src="' + U.esc(m.captions) + '" srclang="en" label="English" default>' : '') + '</video>'
      : '<div class="reel-loading">Loading reel…</div><iframe title="' + U.esc('Instagram reel ' + (current + 1) + ': ' + title) + '" src="' + igUrl(id) + 'embed/" loading="eager" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';

    var html =
      '<div class="reel-player">' +
        '<div class="reel-frame">' + player + '</div>' +
        '<div class="reel-side on-dark">' +
          '<p class="label">' + U.esc(t('reels.title')) + '</p>' +
          '<div><p class="reel-cat">' + U.esc(catObj ? S.loc(catObj, 'name') : '') + '</p><h2>' + U.esc(title) + '</h2></div>' +
          '<div class="reel-nav">' +
            '<button class="icon-btn icon-btn--outline" type="button" data-reel-prev aria-label="Previous reel">' + U.icon('arrowLeft') + '</button>' +
            '<form data-reel-jump><label for="reel-jump-input" class="visually-hidden">' + U.esc(t('reel.go')) + '</label>No.<input id="reel-jump-input" type="number" inputmode="numeric" min="1" max="' + list.length + '" value="' + (current + 1) + '"> ' + U.esc(t('reel.of')) + ' ' + list.length + '</form>' +
            '<button class="icon-btn icon-btn--outline" type="button" data-reel-next aria-label="Next reel">' + U.icon('arrowRight') + '</button>' +
          '</div>' +
          '<p class="note">' + U.icon('info') + '<span>' + U.esc(m.video ? 'Video provided by Saaj Jewellery.' : t('reel.signin')) + '</span></p>' +
          '<div class="reel-actions">' +
            '<a class="btn btn--gold" href="' + U.esc(S.wa.link(S.wa.msg.reel(id, current))) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + U.esc(t('reel.ask')) + '</a>' +
            '<a class="btn btn--ghost-light" href="' + igUrl(id) + '" target="_blank" rel="noopener">' + U.icon('instagram') + U.esc(t('btn.openInstagram')) + '</a>' +
            '<button class="btn btn--ghost-light" type="button" data-share data-share-url="' + igUrl(id) + '" data-share-text="' + U.esc('Saaj Jewellery — ' + title) + '">' + U.icon('share') + U.esc(t('btn.share')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    /* Re-rendering replaces the focused control; remember it so focus stays inside the dialog */
    var focusKey = null;
    if (modal.isOpen && modal.el.contains(document.activeElement)) {
      var ae = document.activeElement;
      focusKey = ae.matches('[data-reel-prev]') ? '[data-reel-prev]' : ae.matches('[data-reel-next]') ? '[data-reel-next]' : ae.id === 'reel-jump-input' ? '#reel-jump-input' : null;
    }
    var content = modal.isOpen ? (modal.content.innerHTML = html, modal.content) : modal.open(html, title);
    if (modal.isOpen && focusKey !== undefined && modal.el.contains(document.activeElement) === false) {
      var target = focusKey && content.querySelector(focusKey);
      (target || modal.panel).focus({ preventScroll: true });
    }
    modal.el.setAttribute('aria-label', title + ' — reel ' + (current + 1));

    var frame = content.querySelector('iframe');
    clearTimeout(loadTimer);
    if (frame) {
      frame.addEventListener('load', function () { var l = content.querySelector('.reel-loading'); if (l) l.remove(); });
      loadTimer = setTimeout(function () {
        var l = content.querySelector('.reel-loading');
        if (l) l.innerHTML = '<div style="text-align:center;padding:1.5rem;text-transform:none;letter-spacing:0;line-height:1.6">This reel could not be shown here.<br><a class="link-line" href="' + igUrl(id) + '" target="_blank" rel="noopener">' + U.esc(t('btn.openInstagram')) + '</a></div>';
      }, 12000);
    }
    var vid = content.querySelector('video');
    if (vid) vid.play().catch(function () { /* autoplay blocked — controls remain */ });

    content.querySelector('[data-reel-prev]').onclick = function () { show(current - 1); };
    content.querySelector('[data-reel-next]').onclick = function () { show(current + 1); };
    content.querySelector('[data-reel-jump]').onsubmit = function (e) {
      e.preventDefault();
      var n = parseInt(e.target.querySelector('input').value, 10);
      if (n >= 1 && n <= list.length) show(n - 1);
    };
    /* Swipe on the side panel (the embed captures its own touches) */
    var side = content.querySelector('.reel-side'), sx = null;
    side.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') sx = e.clientX; });
    side.addEventListener('pointerup', function (e) { if (sx !== null && Math.abs(e.clientX - sx) > 60) show(current + (e.clientX < sx ? 1 : -1)); sx = null; });
  }

  /* ---------------- Featured teaser grid ---------------- */
  function renderFeatured() {
    U.$$('[data-reels-featured]').forEach(function (el) {
      var list = ids().filter(function (id) { return meta(id).featured; });
      el.innerHTML = list.map(function (id) { return S.ui.reelCard(id, ids().indexOf(id)); }).join('');
    });
  }

  /* ---------------- Full gallery with filters, load more, pagination ---------------- */
  function initGallery() {
    var el = U.$('[data-reels-gallery]');
    if (!el) return;
    var state = { cat: U.param('cat') || 'all', start: 0, end: PAGE };
    var grid = el.querySelector('[data-reels-grid]');
    var chips = el.querySelector('[data-reels-filters]');
    var more = el.querySelector('[data-reels-more]');
    var pag = el.querySelector('[data-reels-pages]');
    var status = el.querySelector('[data-reels-status]');

    chips.innerHTML = (D.reelCategories || []).map(function (c) {
      var n = filtered(c.slug).length;
      return '<button class="chip" type="button" data-cat="' + c.slug + '" aria-pressed="' + (state.cat === c.slug) + '">' + U.esc(S.loc(c, 'name')) + ' <span class="muted" style="margin-left:.4em;opacity:.7">' + n + '</span></button>';
    }).join('');

    function filtered(cat) {
      return ids().map(function (id, i) { return { id: id, i: i }; }).filter(function (r) {
        if (cat === 'all') return true;
        if (cat === 'featured') return meta(r.id).featured;
        return catOf(r.id) === cat;
      });
    }
    function render(append) {
      var list = filtered(state.cat);
      var slice = list.slice(state.start, state.end);
      if (!append) grid.innerHTML = '';
      var startIdx = append ? grid.children.length + state.start : state.start;
      grid.insertAdjacentHTML('beforeend', list.slice(startIdx, state.end).map(function (r) { return S.ui.reelCard(r.id, r.i); }).join(''));
      status.textContent = list.length ? 'Showing ' + (state.start + 1) + '–' + Math.min(state.end, list.length) + ' of ' + list.length + ' reels' : 'No reels in this category yet.';
      var remaining = list.length - state.end;
      more.innerHTML = remaining > 0
        ? '<div class="progress-line"><i style="transform:scaleX(' + (Math.min(state.end, list.length) / list.length) + ')"></i></div><button class="btn btn--ghost-light" type="button" data-reels-load data-magnetic>' + U.esc(t('btn.loadMore')) + ' (' + Math.min(PAGE, remaining) + ')</button>'
        : '';
      /* Pagination */
      var pages = Math.ceil(list.length / PAGE);
      var curPage = Math.floor(state.start / PAGE) + 1;
      var lastPage = Math.ceil(state.end / PAGE);
      if (pages <= 1) { pag.innerHTML = ''; }
      else {
        var nums = [];
        for (var p = 1; p <= pages; p++) {
          if (p === 1 || p === pages || Math.abs(p - curPage) <= 1 || Math.abs(p - lastPage) <= 1) nums.push(p);
          else if (nums[nums.length - 1] !== '…') nums.push('…');
        }
        pag.innerHTML = nums.map(function (n) {
          if (n === '…') return '<span aria-hidden="true">…</span>';
          var cur = n >= curPage && n <= lastPage;
          return '<button type="button" data-reels-page="' + n + '"' + (cur ? ' aria-current="page"' : '') + ' aria-label="Page ' + n + '">' + n + '</button>';
        }).join('');
      }
      if (S.anim) S.anim.bind(grid);
      if (S.anim) S.anim.refresh();
      void slice;
    }
    el.addEventListener('click', function (e) {
      var c = e.target.closest('[data-cat]');
      if (c) {
        state.cat = c.getAttribute('data-cat'); state.start = 0; state.end = PAGE;
        U.$$('[data-cat]', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b === c)); });
        render();
      }
      if (e.target.closest('[data-reels-load]')) { state.end += PAGE; render(true); }
      var pg = e.target.closest('[data-reels-page]');
      if (pg) {
        var n = +pg.getAttribute('data-reels-page');
        state.start = (n - 1) * PAGE; state.end = state.start + PAGE;
        render();
        var top = el.getBoundingClientRect().top + window.scrollY - 100;
        if (S.lenis) S.lenis.scrollTo(top); else window.scrollTo({ top: top });
      }
    });
    var jump = el.querySelector('[data-reels-jump]');
    if (jump) {
      jump.querySelector('input').max = ids().length;
      jump.addEventListener('submit', function (e) {
        e.preventDefault();
        var n = parseInt(jump.querySelector('input').value, 10);
        if (n >= 1 && n <= ids().length) show(n - 1);
      });
    }
    U.$$('[data-reel-total]').forEach(function (n) { n.textContent = ids().length; });
    render();
    /* Deep link: reels.html?reel=<id> */
    var deep = U.param('reel');
    if (deep) setTimeout(function () { open(deep); }, 400);
  }

  S.reels = {
    open: open,
    init: function () {
      renderFeatured();
      initGallery();
      U.$$('[data-reel-total]').forEach(function (n) { n.textContent = ids().length; });
      document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-play-reel]');
        if (!b) return;
        e.preventDefault();
        if (S.nav && S.nav.closeMenu) S.nav.closeMenu();
        open(b.getAttribute('data-play-reel'));
      });
    }
  };
})();
