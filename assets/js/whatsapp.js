/* =====================================================================
   whatsapp.js — builds pre-filled WhatsApp enquiry links
   Every message opens WhatsApp for the customer to REVIEW and send.
   Nothing is sent automatically and nothing is stored.
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var b = (S.data && S.data.business) || {};
  var base = b.whatsappBase || 'https://wa.me/919588699059';

  function pageUrl(path) {
    try { return new URL(path, location.href).href; } catch (e) { return ''; }
  }
  function isHttp() { return /^https?:/.test(location.protocol); }

  var wa = (S.wa = {});

  /** Build a wa.me link with an encoded message. */
  wa.link = function (message) {
    return base + (message ? '?text=' + encodeURIComponent(message) : '');
  };

  /** Open WhatsApp in a new tab (falls back to same tab if blocked). */
  wa.open = function (message) {
    var url = wa.link(message);
    var w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
    return url;
  };

  wa.msg = {
    general: function () {
      return 'Hello Saaj Jewellery,\n\nI would like to know more about your jewellery collections.';
    },
    product: function (p, mode) {
      var c = S.util && S.util.collection(p.collection);
      var lines = [
        'Hello Saaj Jewellery,',
        '',
        mode === 'rent'
          ? 'I would like to enquire about renting this piece:'
          : 'I am interested in this piece:',
        '',
        'Design: ' + p.name,
        c ? 'Collection: ' + c.name : null,
        isHttp() ? 'Link: ' + pageUrl('product.html?id=' + encodeURIComponent(p.id)) : null,
        '',
        mode === 'rent'
          ? 'Please share availability for my event date, rental charges and collection details.'
          : 'Please share the price and current availability.'
      ];
      return lines.filter(function (l) { return l !== null; }).join('\n');
    },
    collection: function (c) {
      return 'Hello Saaj Jewellery,\n\nI would like to see designs from your ' + c.name + ' collection. Please share what is currently available.';
    },
    reel: function (id, index) {
      return 'Hello Saaj Jewellery,\n\nI saw this reel and would like to know more about the jewellery in it (buy or rent):\n' +
        'https://www.instagram.com/reel/' + id + '/' + (index != null ? '\n(Reel no. ' + (index + 1) + ' on your website)' : '');
    },
    look: function (label) {
      return 'Hello Saaj Jewellery,\n\nI love this look from your lookbook: ' + label + '. Please share similar designs and availability.';
    },
    /** Rental enquiry message — format follows the brief exactly. */
    rental: function (f) {
      return [
        'Hello Saaj Jewellery,',
        '',
        'I would like to enquire about jewellery rentals.',
        '',
        'Name: ' + f.name,
        'Contact Number: ' + f.mobile,
        'Event Date: ' + f.date,
        'Occasion: ' + f.occasion,
        'Preferred Jewellery: ' + (f.preferred || '-'),
        'Additional Requirements: ' + (f.notes || '-'),
        '',
        'Please share available designs, rental charges and collection details.'
      ].join('\n');
    },
    contact: function (f) {
      return [
        'Hello Saaj Jewellery,',
        '',
        f.message,
        '',
        'Name: ' + f.name,
        f.mobile ? 'Contact Number: ' + f.mobile : null
      ].filter(function (l) { return l !== null; }).join('\n');
    },
    wishlist: function (items) {
      return 'Hello Saaj Jewellery,\n\nI have shortlisted these from your website:\n' +
        items.map(function (n, i) { return (i + 1) + '. ' + n; }).join('\n') +
        '\n\nPlease share prices, availability and rental options.';
    }
  };
})();
