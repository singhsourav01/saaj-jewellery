/* =====================================================================
   search.js — full-screen instant search across jewellery, collections
   and pages. Press "/" anywhere to open, Escape to close.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var t = S.t;

  var PAGES = [
    { href: 'bridal.html', key: 'nav.bridal', words: 'bridal wedding bride vadhu लग्न वधू' },
    { href: 'rentals.html', key: 'nav.rentals', words: 'rent rental hire booking भाड्याने' },
    { href: 'lookbook.html', key: 'nav.lookbook', words: 'lookbook look style styling' },
    { href: 'reels.html', key: 'nav.reels', words: 'reels video instagram film' },
    { href: 'about.html', key: 'nav.story', words: 'about story saaj' },
    { href: 'contact.html', key: 'nav.contact', words: 'contact store visit address location map phone directions wagholi pune' },
    { href: 'faq.html', key: 'nav.faq', words: 'faq questions help price' },
    { href: 'wishlist.html', key: 'nav.wishlist', words: 'wishlist saved favourites heart' }
  ];
  var SUGGEST = ['Bridal', 'Bangles', 'Mangalsutra', 'Jhumkas', 'Coral', 'Vati', 'Rent'];

  function norm(s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); }
  function match(hay, q) {
    var h = norm(hay);
    return q.split(/\s+/).every(function (w) { return h.indexOf(w) > -1; });
  }
  function highlight(text, q) {
    var safe = U.esc(text);
    var w = q.split(/\s+/)[0];
    if (!w) return safe;
    var i = norm(text).indexOf(w);
    if (i < 0) return safe;
    return U.esc(text.slice(0, i)) + '<mark>' + U.esc(text.slice(i, i + w.length)) + '</mark>' + U.esc(text.slice(i + w.length));
  }

  var overlay, input, results, isOpen = false, opener;

  function render(qRaw) {
    var q = norm(qRaw).trim();
    if (!q) { results.innerHTML = ''; return; }
    var prods = (S.data.products || []).filter(function (p) {
      var c = U.collection(p.collection) || {};
      return match([p.name, p.name_mr, c.name, c.name_mr, p.description, (p.details || []).join(' '), (p.occasions || []).join(' '), p.enquiry.join(' ')].join(' '), q);
    });
    var colls = U.visibleCollections().filter(function (c) { return match([c.name, c.name_mr, c.short, c.description, c.slug].join(' '), q); });
    var pages = PAGES.filter(function (p) { return match(t(p.key) + ' ' + p.words, q); });
    var out = '';
    if (prods.length) {
      out += group(t('search.products'), prods.slice(0, 8).map(function (p) {
        var c = U.collection(p.collection);
        return hit('product.html?id=' + encodeURIComponent(p.id), '<img src="' + U.esc(p.images[0].src) + '" alt="" loading="lazy" width="56" height="56">', highlight(S.loc(p, 'name'), q), c ? S.loc(c, 'name') : '');
      }));
    }
    if (colls.length) {
      out += group(t('search.collections'), colls.slice(0, 8).map(function (c) {
        var img = c.cover ? '<img src="' + U.esc(c.cover.src) + '" alt="" loading="lazy" width="56" height="56">' : '<span class="hit-ph" aria-hidden="true">' + U.esc(c.name.charAt(0)) + '</span>';
        return hit('collection.html?c=' + encodeURIComponent(c.slug), img, highlight(S.loc(c, 'name'), q), S.loc(c, 'short'));
      }));
    }
    if (pages.length) {
      out += group(t('search.pages'), pages.map(function (p) {
        return hit(p.href, '<span class="hit-ph" aria-hidden="true">' + U.esc(t(p.key).charAt(0)) + '</span>', U.esc(t(p.key)), '');
      }));
    }
    results.innerHTML = out || '<p class="search-empty">' + U.esc(t('search.empty')) + '</p>';
  }
  function group(title, items) {
    return '<section class="search-group"><h2>' + U.esc(title) + '</h2><ul role="list">' + items.join('') + '</ul></section>';
  }
  function hit(href, media, title, sub) {
    return '<li><a class="search-hit" href="' + href + '">' + media + '<div><strong>' + title + '</strong><span>' + U.esc(sub) + '</span></div>' + U.icon('arrowRight') + '</a></li>';
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    opener = document.activeElement;
    overlay.hidden = false;
    S.lockScroll(true);
    requestAnimationFrame(function () { requestAnimationFrame(function () { overlay.classList.add('is-open'); }); });
    setTimeout(function () { input.focus(); }, 60);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    overlay.classList.remove('is-open');
    S.lockScroll(false);
    setTimeout(function () { if (!isOpen) overlay.hidden = true; }, 460);
    if (opener && opener.focus) opener.focus();
  }

  S.search = {
    open: open, close: close,
    init: function () {
      overlay = U.$('#search-overlay');
      if (!overlay) return;
      input = U.$('#search-input');
      results = overlay.querySelector('.search-results');
      var suggest = overlay.querySelector('.search-suggest');
      suggest.insertAdjacentHTML('beforeend', SUGGEST.map(function (s) { return '<button class="chip" type="button" data-suggest="' + s + '">' + s + '</button>'; }).join(''));

      document.addEventListener('click', function (e) {
        if (e.target.closest('[data-open-search]')) { e.preventDefault(); if (S.nav && S.nav.closeMenu) S.nav.closeMenu(); open(); }
        if (e.target.closest('[data-close-search]')) close();
        var sg = e.target.closest('[data-suggest]');
        if (sg) { input.value = sg.getAttribute('data-suggest'); render(input.value); input.focus(); }
      });
      input.addEventListener('input', U.debounce(function () { render(input.value); }, 80));
      overlay.querySelector('form').addEventListener('submit', function (e) {
        e.preventDefault();
        var first = results.querySelector('a');
        if (first) S.nav.transitionTo(first.href);
        else if (input.value.trim()) S.nav.transitionTo('collections.html?q=' + encodeURIComponent(input.value.trim()));
      });
      overlay.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          var links = U.$$('.search-hit', overlay);
          if (!links.length) return;
          e.preventDefault();
          var i = links.indexOf(document.activeElement);
          i = e.key === 'ArrowDown' ? Math.min(links.length - 1, i + 1) : i - 1;
          if (i < 0) input.focus(); else links[i].focus();
        }
        U.trapFocus(overlay, e);
      });
      document.addEventListener('keydown', function (e) {
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && !document.documentElement.classList.contains('modal-open')) { e.preventDefault(); open(); }
      });
    }
  };
})();
