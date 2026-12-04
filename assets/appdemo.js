/* ALETHY · Demo de la app de marca: instalar → abrir → repetir pedido y recibir avisos. Marca de ejemplo. */
(function () {
  var ES = (document.documentElement.lang || 'en').slice(0, 2) === 'es';
  function t(en, es) { return ES ? es : en; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function onColor(hex) { var c = hex.replace('#', ''); var r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16); return (r * 299 + g * 587 + b * 114) / 1000 > 160 ? '#111' : '#fff'; }

  function mount(root) {
    var screen = root.querySelector('[data-app-screen]'), steps = root.querySelector('[data-app-steps]'); if (!screen || !steps) return;
    var nameIn = root.querySelector('[data-app-name]'), sw = root.querySelector('[data-app-colors]');
    var S = { step: 0, name: '', col: '#2E9E4F', ordered: false };
    var LABEL = [t('1 · Install', '1 · Instalar'), t('2 · Open', '2 · Abrir'), t('3 · Reorder', '3 · Repetir pedido')];
    LABEL.forEach(function (l, i) { var b = document.createElement('button'); b.type = 'button'; b.dataset.s = i; b.textContent = l; b.setAttribute('aria-selected', i === 0 ? 'true' : 'false'); steps.appendChild(b); });
    ['#2E9E4F', '#B426EB', '#E4002B', '#2F80FF', '#D9822B', '#C27C88', '#0F1B2D', '#FFB11A'].forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.style.background = c; b.dataset.c = c; b.setAttribute('aria-label', c); b.setAttribute('aria-pressed', c === S.col ? 'true' : 'false'); sw.appendChild(b); });
    function nm() { return S.name.trim() || 'La Despensa'; }

    function view() {
      var n = nm(), L = (n[0] || 'L').toUpperCase(), o = onColor(S.col);
      var icon = '<span class="a-ic" style="background:' + S.col + ';color:' + o + '">' + esc(L) + '</span>';
      if (S.step === 0) return '<div class="a-home"><div class="a-time">9:41</div><div class="a-grid"><span class="a-x"></span><span class="a-x"></span><span class="a-x"></span><span class="a-x"></span><span class="a-x"></span><span class="a-x"></span><span class="a-x"></span>' +
        '<button type="button" class="a-icon" data-go="1">' + icon + '<small>' + esc(n) + '</small></button></div>' +
        '<div class="a-sheet"><b>' + t('Add to Home Screen', 'Agregar a pantalla de inicio') + '</b><div class="a-sr">' + icon + '<div><b>' + esc(n) + '</b><small>' + t('Your own icon, name and colors', 'Tu propio ícono, nombre y colores') + '</small></div></div><p>' + t('Tap the icon to open the app', 'Toca el ícono para abrir la app') + '</p></div></div>';
      if (S.step === 1) return '<div class="a-app" style="--ab:' + S.col + ';--ao:' + o + '"><div class="a-top">' + icon + '<b>' + esc(n) + '</b></div><div class="a-hero"><b>' + t('Your weekly shop, delivered', 'Tu compra de la semana, a domicilio') + '</b><span>' + t('Same catalog, cart and tracking as your site', 'El mismo catálogo, carrito y rastreo de tu sitio') + '</span></div><div class="a-cats"><span>🥑</span><span>🍚</span><span>🥚</span><span>☕</span></div><div class="a-last"><small>' + t('Your last order', 'Tu último pedido') + '</small><b>🥑 2 · 🍚 1 · 🥚 1</b><button type="button" data-go="2">' + t('Reorder', 'Repetir pedido') + '</button></div></div>';
      return '<div class="a-app" style="--ab:' + S.col + ';--ao:' + o + '"><div class="a-top">' + icon + '<b>' + esc(n) + '</b></div>' + (S.ordered ? '<div class="a-ok"><i>✓</i><b>' + t('Order sent', 'Pedido enviado') + '</b><span>' + t('Same items as last time. One tap.', 'Lo mismo que la vez pasada. Un toque.') + '</span></div><div class="a-push"><div>' + icon + '</div><p><b>' + esc(n) + '</b><span>' + t('Your order is on the way 🛵', 'Tu pedido va en camino 🛵') + '</span></p><small>' + t('now', 'ahora') + '</small></div>' : '<div class="a-last"><small>' + t('Your last order', 'Tu último pedido') + '</small><b>🥑 2 · 🍚 1 · 🥚 1</b><button type="button" data-order="1">' + t('Reorder now', 'Repetir ahora') + '</button></div>') + '</div>';
    }
    function render(anim) {
      screen.innerHTML = view() + '<div class="d-foot">' + t('Sample brand · illustrative', 'Marca de ejemplo · ilustrativo') + '</div>';
      [].forEach.call(steps.children, function (b) { b.setAttribute('aria-selected', +b.dataset.s === S.step ? 'true' : 'false'); });
      if (anim) { screen.classList.remove('swap'); void screen.offsetWidth; screen.classList.add('swap'); }
    }
    steps.addEventListener('click', function (e) { var b = e.target.closest('button[data-s]'); if (!b) return; S.step = +b.dataset.s; S.ordered = false; render(true); });
    screen.addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (g) { S.step = +g.dataset.go; S.ordered = false; render(true); return; } if (e.target.closest('[data-order]')) { S.ordered = true; render(true); } });
    nameIn.addEventListener('input', function () { S.name = nameIn.value.slice(0, 20); render(false); });
    sw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; S.col = b.dataset.c; [].forEach.call(sw.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); render(false); });
    render(false);
  }
  document.querySelectorAll('[data-widget="app"]').forEach(mount);
})();
