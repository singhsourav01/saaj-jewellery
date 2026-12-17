/* =====================================================================
   language.js — English (default) / Marathi switching
   Loads first so every other module can call SAAJ.t().
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var KEY = 'saaj-lang';
  var tr = (S.data && S.data.translations) || { en: {}, mr: {} };
  var lang = 'en';
  try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) { /* storage blocked */ }
  if (!tr[lang]) lang = 'en';

  S.lang = lang;
  document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

  /** Translate a key; falls back to English, then to the given fallback. */
  S.t = function (key, fallback) {
    if (tr[lang] && tr[lang][key] != null) return tr[lang][key];
    if (tr.en && tr.en[key] != null) return tr.en[key];
    return fallback != null ? fallback : key;
  };

  /** Pick a localised field from a data object, e.g. S.loc(product, 'name'). */
  S.loc = function (obj, field) {
    if (!obj) return '';
    return (lang === 'mr' && obj[field + '_mr']) || obj[field] || '';
  };

  /** Apply translations to static markup (English is already in the HTML). */
  S.applyI18n = function (root) {
    root = root || document;
    if (lang === 'en') return;
    var dict = tr[lang] || {};
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    root.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        var v = dict[(p[1] || '').trim()];
        if (p[0] && v != null) el.setAttribute(p[0].trim(), v);
      });
    });
  };

  /** Switch language, remember it and reload the page gracefully. */
  S.setLang = function (next) {
    if (!tr[next]) return;
    try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
    if (S.nav && S.nav.transitionTo) S.nav.transitionTo(location.href);
    else location.reload();
  };

  S.toggleLang = function () { S.setLang(lang === 'mr' ? 'en' : 'mr'); };
})();
