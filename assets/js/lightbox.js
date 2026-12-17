/* =====================================================================
   lightbox.js — fullscreen image viewer with zoom, pan, prev/next,
   swipe and keyboard support.
   Usage: SAAJ.lightbox.open([{src, alt}], startIndex)
   Or markup: <a href="big.webp" data-lightbox="group" data-caption="…">
   ===================================================================== */
(function () {
  'use strict';
  var S = (window.SAAJ = window.SAAJ || {});
  var U = S.util;
  var el, img, stage, caption, counter, items = [], index = 0, zoom = 1, pan = { x: 0, y: 0 }, opener;

  function build() {
    el = U.html(
      '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>' +
        '<div class="lb-top"><span class="lb-count" aria-live="polite"></span><div class="lb-tools">' +
          '<button class="icon-btn" type="button" data-lb-zoom aria-label="Zoom">' + U.icon('zoom') + '</button>' +
          '<button class="icon-btn" type="button" data-lb-close aria-label="' + U.esc(S.t('nav.close')) + '">' + U.icon('close') + '</button>' +
        '</div></div>' +
        '<div class="lb-stage"><button class="icon-btn lb-prev" type="button" data-lb-prev aria-label="Previous image">' + U.icon('arrowLeft') + '</button>' +
          '<img alt="">' +
          '<button class="icon-btn lb-next" type="button" data-lb-next aria-label="Next image">' + U.icon('arrowRight') + '</button></div>' +
        '<p class="lb-caption"></p>' +
      '</div>'
    );
    document.body.appendChild(el);
    img = el.querySelector('img');
    stage = el.querySelector('.lb-stage');
    caption = el.querySelector('.lb-caption');
    counter = el.querySelector('.lb-count');

    el.addEventListener('click', function (e) {
      if (e.target.closest('[data-lb-close]')) close();
      else if (e.target.closest('[data-lb-next]')) show(index + 1);
      else if (e.target.closest('[data-lb-prev]')) show(index - 1);
      else if (e.target.closest('[data-lb-zoom]')) setZoom(zoom > 1 ? 1 : 2.2);
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(index + 1);
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === '+' || e.key === '=') setZoom(2.2);
      if (e.key === '-') setZoom(1);
      U.trapFocus(el, e);
    });

    /* Click to zoom at point; drag to pan; swipe to navigate */
    var down = null, moved = false;
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      down = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
      moved = false;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (zoom > 1 && moved) {
        stage.classList.add('is-dragging');
        pan.x = down.px + dx; pan.y = down.py + dy;
        apply();
      }
    });
    stage.addEventListener('pointerup', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      stage.classList.remove('is-dragging');
      if (!moved && e.target === img) {
        if (zoom > 1) setZoom(1);
        else {
          var r = img.getBoundingClientRect();
          setZoom(2.2, (r.left + r.width / 2 - e.clientX) * 1.2, (r.top + r.height / 2 - e.clientY) * 1.2);
        }
      } else if (zoom === 1 && moved && Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      down = null;
    });
    stage.addEventListener('wheel', function (e) { e.preventDefault(); setZoom(e.deltaY < 0 ? 2.2 : 1); }, { passive: false });
  }

  function apply() { img.style.transform = 'translate(' + pan.x + 'px,' + pan.y + 'px) scale(' + zoom + ')'; }
  function setZoom(z, x, y) {
    zoom = z; pan.x = z > 1 ? (x || 0) : 0; pan.y = z > 1 ? (y || 0) : 0;
    stage.classList.toggle('is-zoomed', z > 1);
    apply();
  }
  function show(i) {
    if (!items.length) return;
    index = (i + items.length) % items.length;
    var it = items[index];
    setZoom(1);
    img.style.opacity = 0;
    img.onload = function () { img.style.opacity = 1; };
    img.src = it.src;
    img.alt = it.alt || '';
    caption.textContent = it.caption || it.alt || '';
    counter.textContent = (index + 1) + ' / ' + items.length;
    var multi = items.length > 1;
    el.querySelector('.lb-prev').hidden = !multi;
    el.querySelector('.lb-next').hidden = !multi;
  }
  function open(list, start) {
    if (!el) build();
    items = list || [];
    opener = document.activeElement;
    el.hidden = false;
    S.lockScroll(true);
    requestAnimationFrame(function () { el.classList.add('is-open'); });
    show(start || 0);
    setTimeout(function () { el.querySelector('[data-lb-close]').focus(); }, 50);
  }
  function close() {
    if (!el || el.hidden) return;
    el.classList.remove('is-open');
    S.lockScroll(false);
    setTimeout(function () { el.hidden = true; img.removeAttribute('src'); }, 400);
    if (opener && opener.focus) opener.focus();
  }

  S.lightbox = {
    open: open, close: close,
    init: function () {
      document.addEventListener('click', function (e) {
        var a = e.target.closest('[data-lightbox]');
        if (!a) return;
        e.preventDefault();
        var group = a.getAttribute('data-lightbox');
        var all = U.$$('[data-lightbox="' + group + '"]');
        open(all.map(function (n) {
          var im = n.querySelector('img');
          return { src: n.getAttribute('href') || (im && im.src), alt: im ? im.alt : '', caption: n.getAttribute('data-caption') };
        }), all.indexOf(a));
      });
    }
  };
})();
