/* ALETHY · sesión 3: recomendador de paquete, matriz de funciones y barra fija.
   Sin dependencias. Todo el texto viene ya renderizado en el HTML (ES/EN); aquí solo hay lógica. */
(function () {
  'use strict';

  // ---- Recomendador: el paquete más chico que cubre todo lo marcado ----
  document.querySelectorAll('[data-rec]').forEach(function (root) {
    var boxes = root.querySelectorAll('input[type=checkbox]');
    var empty = root.querySelector('[data-empty]');
    var results = root.querySelectorAll('[data-res]');
    function update() {
      var tier = -1, labels = [];
      boxes.forEach(function (b) {
        if (b.checked) { tier = Math.max(tier, +b.dataset.tier); labels.push(b.dataset.label); }
      });
      empty.hidden = tier >= 0;
      results.forEach(function (r) {
        var show = +r.dataset.res === tier;
        r.hidden = !show;
        if (show) r.querySelector('[data-cov]').textContent = labels.join(' · ');
      });
    }
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    update();
  });

  // ---- Matriz: «Lo clave / Todo» ----
  document.querySelectorAll('[data-mx]').forEach(function (root) {
    var btns = root.querySelectorAll('[data-mx-mode]');
    function set(mode) {
      root.dataset.mode = mode;
      btns.forEach(function (b) {
        var on = b.dataset.mxMode === mode;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.mxMode); }); });
    set('key');
  });

  // ---- Barra fija: aparece al bajar del primer bloque y se esconde cuando ya se ve «Reservar» ----
  var bar = document.querySelector('[data-sticky]');
  if (bar) {
    var book = document.getElementById('book');
    var bookVisible = false;
    var phonesSeen = 0; // demos (.phone) a la vista: la barra se esconde para no tapar los botones de respuesta del chat
    function sync() {
      var show = window.scrollY > 520 && !bookVisible && phonesSeen === 0;
      if (show) { bar.hidden = false; requestAnimationFrame(function () { bar.classList.add('show'); }); }
      else { bar.classList.remove('show'); }
    }
    bar.addEventListener('transitionend', function () { if (!bar.classList.contains('show')) bar.hidden = true; });
    if (book && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { bookVisible = e[0].isIntersecting; sync(); }, { threshold: 0.1 }).observe(book);
    }
    if ('IntersectionObserver' in window) {
      var seen = new Set();
      var pio = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
        phonesSeen = seen.size; sync();
      }, { threshold: 0.2 });
      document.querySelectorAll('.phone').forEach(function (ph) { pio.observe(ph); });
    }
    window.addEventListener('scroll', sync, { passive: true });
    sync();
  }

  // ---- Clips de fondo: se cargan y reproducen solo mientras se ven (ahorra datos); con «reducir movimiento» queda el cartel ----
  var vids = document.querySelectorAll('video[data-src]');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (vids.length && !calm && 'IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if (!v.src) v.src = v.getAttribute('data-src'); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (v.src) v.pause();
      });
    }, { rootMargin: '150px' });
    vids.forEach(function (v) { vio.observe(v); });
  }
})();
