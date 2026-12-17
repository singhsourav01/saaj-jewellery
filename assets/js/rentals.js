/* =====================================================================
   rentals.js — rental enquiry + general contact forms.
   Front-end only: validates, then opens WhatsApp with a pre-filled
   message for the customer to review. No data is stored or sent.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var t = S.t;

  var OCCASIONS = ['Wedding', 'Engagement', 'Haldi', 'Mehendi', 'Sangeet', 'Reception', 'Festival', 'Traditional function', 'Photoshoot', 'Other'];

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate());
  }
  function formatDate(iso) {
    var p = iso.split('-');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return +p[2] + ' ' + months[+p[1] - 1] + ' ' + p[0];
  }
  function cleanPhone(v) { return String(v || '').replace(/[\s\-()]/g, ''); }
  function validPhone(v) { return /^(\+?91)?[6-9]\d{9}$/.test(cleanPhone(v)); }

  function setError(field, msg) {
    var wrap = field.closest('.field');
    var err = wrap && wrap.querySelector('.field-error');
    if (wrap) wrap.classList.toggle('is-invalid', !!msg);
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }

  var RULES = {
    name: function (v) { v = v.trim(); return v.length < 2 ? 'Please enter your full name.' : v.length > 80 ? 'Please keep the name under 80 characters.' : ''; },
    mobile: function (v, req) { if (!v.trim()) return req ? 'Please enter your mobile number.' : ''; return validPhone(v) ? '' : 'Please enter a valid 10-digit Indian mobile number.'; },
    date: function (v) { if (!v) return 'Please choose your event date.'; return v < todayISO() ? 'The event date cannot be in the past.' : ''; },
    occasion: function (v) { return v ? '' : 'Please select the occasion.'; },
    message: function (v) { return v.trim().length < 5 ? 'Please write a short message.' : ''; }
  };

  function validate(form, names, optionalMobile) {
    var firstBad = null;
    names.forEach(function (n) {
      var f = form.elements[n];
      if (!f) return;
      var msg = RULES[n] ? RULES[n](f.value, !optionalMobile) : '';
      setError(f, msg);
      if (msg && !firstBad) firstBad = f;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function liveValidate(form, names, optionalMobile) {
    names.forEach(function (n) {
      var f = form.elements[n];
      if (!f) return;
      f.addEventListener('blur', function () { if (f.value) setError(f, RULES[n](f.value, !optionalMobile)); });
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') setError(f, RULES[n](f.value, !optionalMobile)); });
    });
  }

  function initRentalForm(form) {
    var occ = form.elements.occasion;
    var pref = form.elements.preferred;
    if (occ && occ.options.length <= 1) {
      occ.insertAdjacentHTML('beforeend', OCCASIONS.map(function (o) { return '<option>' + U.esc(o) + '</option>'; }).join(''));
    }
    if (pref && pref.tagName === 'SELECT' && pref.options.length <= 1) {
      var opts = ['Complete bridal look'].concat(U.visibleCollections().map(function (c) { return c.name; })).concat(['Not sure yet — please suggest']);
      pref.insertAdjacentHTML('beforeend', opts.map(function (o) { return '<option>' + U.esc(o) + '</option>'; }).join(''));
      /* Pre-select from ?item=<product id> or ?c=<collection> */
      var item = U.product(U.param('item'));
      var coll = U.collection(U.param('c'));
      var want = item ? item.name : coll ? coll.name : null;
      if (want) {
        if (![].some.call(pref.options, function (o) { return o.value === want; })) pref.insertAdjacentHTML('afterbegin', '<option>' + U.esc(want) + '</option>');
        pref.value = want;
      }
    }
    var date = form.elements.date;
    if (date) date.min = todayISO();

    var names = ['name', 'mobile', 'date', 'occasion'];
    liveValidate(form, names);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form, names)) return;
      S.wa.open(S.wa.msg.rental({
        name: form.elements.name.value.trim(),
        mobile: cleanPhone(form.elements.mobile.value),
        date: formatDate(form.elements.date.value),
        occasion: form.elements.occasion.value,
        preferred: pref ? pref.value : '',
        notes: (form.elements.notes && form.elements.notes.value.trim()) || ''
      }));
      var st = form.querySelector('[data-form-status]');
      if (st) st.textContent = 'WhatsApp opened with your enquiry. Review it and press send — the store will confirm availability.';
    });
  }

  function initContactForm(form) {
    var names = ['name', 'mobile', 'message'];
    liveValidate(form, names, true);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form, names, true)) return;
      S.wa.open(S.wa.msg.contact({
        name: form.elements.name.value.trim(),
        mobile: cleanPhone(form.elements.mobile.value),
        message: form.elements.message.value.trim()
      }));
      var st = form.querySelector('[data-form-status]');
      if (st) st.textContent = 'WhatsApp opened with your message. Review it and press send.';
    });
  }

  S.forms = {
    validPhone: validPhone,
    todayISO: todayISO,
    init: function () {
      U.$$('[data-rental-form]').forEach(initRentalForm);
      U.$$('[data-contact-form]').forEach(initContactForm);
    }
  };
})();
