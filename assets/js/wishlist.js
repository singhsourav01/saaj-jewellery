/* =====================================================================
   wishlist.js — LocalStorage wishlist for products ('p:<id>') and
   collections ('c:<slug>'). Persists across visits on this device.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var KEY = 'saaj-wishlist';
  var U = S.util;

  function read() {
    var v = U.store.get(KEY, []);
    return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : [];
  }
  var items = read();
  var listeners = [];

  function save() { U.store.set(KEY, items); }
  function emit(key, added) {
    S.wishlist.updateUI(key, added);
    listeners.forEach(function (fn) { try { fn(items.slice(), key, added); } catch (e) { console.warn(e); } });
  }

  S.wishlist = {
    all: function () { return items.slice(); },
    has: function (key) { return items.indexOf(key) > -1; },
    add: function (key) { if (!this.has(key)) { items.push(key); save(); emit(key, true); } },
    remove: function (key) { var i = items.indexOf(key); if (i > -1) { items.splice(i, 1); save(); emit(key, false); } },
    toggle: function (key) { if (this.has(key)) { this.remove(key); return false; } this.add(key); return true; },
    clear: function () { items = []; save(); emit(null, false); },
    onChange: function (fn) { listeners.push(fn); },
    /** Resolve stored keys into data objects; drops keys whose data was removed. */
    resolve: function () {
      return items.map(function (k) {
        var type = k.slice(0, 2), id = k.slice(2);
        if (type === 'p:') { var p = U.product(id); return p ? { key: k, type: 'product', item: p } : null; }
        if (type === 'c:') { var c = U.collection(id); return c ? { key: k, type: 'collection', item: c } : null; }
        return null;
      }).filter(Boolean);
    },
    updateUI: function (changedKey, added) {
      var count = S.wishlist.resolve().length;
      U.$$('[data-wish-count]').forEach(function (el) {
        el.textContent = count;
        el.classList.toggle('has-items', count > 0);
        if (changedKey) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
      });
      U.$$('[data-wish]').forEach(function (btn) {
        var on = S.wishlist.has(btn.getAttribute('data-wish'));
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        var txt = btn.querySelector('[data-wish-text]');
        if (txt) txt.textContent = on ? S.t('wish.added') : S.t('nav.wishlist');
      });
    },
    init: function () {
      document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-wish]');
        if (!btn) return;
        e.preventDefault();
        var added = S.wishlist.toggle(btn.getAttribute('data-wish'));
        if (added) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
        S.toast(added ? S.t('wish.added') : S.t('wish.removed'));
      });
      /* Keep tabs in sync */
      window.addEventListener('storage', function (e) { if (e.key === KEY) { items = read(); S.wishlist.updateUI(); } });
      S.wishlist.updateUI();
    }
  };
})();
