/* ALETHY · Demo del panel de operaciones: grupos plegables, conversaciones con toma de control, pedidos, interruptores, empaque.
   Datos de ejemplo ficticios. */
(function () {
  var ES = (document.documentElement.lang || 'en').slice(0, 2) === 'es';
  function t(en, es) { return ES ? es : en; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var I = { // iconos de línea
    chat: '<path d="M4 5h16v11H9l-5 4z"/>', bot: '<rect x="5" y="8" width="14" height="10" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01"/>',
    bag: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>', box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',
    moto: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M9 9H7"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    send: '<path d="M4 12l16-8-6 16-3-7z"/>', tag: '<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.5" cy="8.5" r="1"/>', chev: '<path d="M6 9l6 6 6-6"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>'; }

  var GROUPS = [
    { id: 'wa', name: t('WhatsApp & bots', 'WhatsApp y bots'), items: [{ id: 'chats', n: t('Conversations', 'Conversaciones'), i: 'chat', b: 3 }, { id: 'sw', n: t('Switches', 'Interruptores'), i: 'bot' }] },
    { id: 'sales', name: t('Sales', 'Ventas'), items: [{ id: 'orders', n: t('Orders', 'Pedidos'), i: 'bag', b: 4 }] },
    { id: 'ops', name: t('Operations', 'Operación'), items: [{ id: 'pack', n: t('Packing', 'Empaque'), i: 'box' }, { id: 'drivers', n: t('Drivers', 'Repartidores'), i: 'moto' }] }
  ];

  var CHATS = [
    { id: 1, n: 'Camila R.', last: t('Do you have avocados today?', '¿Tienen aguacates hoy?'), tm: '9:41', st: 'bot', u: 1,
      msgs: [['u', t('Do you have avocados today?', '¿Tienen aguacates hoy?')], ['b', t('Yes! Are they for a salad or to ripen at home?', '¡Sí! ¿Son para ensalada o para madurar en casa?')], ['u', t('For a salad', 'Para ensalada')]] },
    { id: 2, n: 'Luis M.', last: t('One box arrived broken', 'Una caja llegó rota'), tm: '9:32', st: 'wait', u: 1,
      msgs: [['u', t('My order arrived and one box was broken', 'Mi pedido llegó y una caja venía rota')], ['b', t('I\'m sorry. This needs a person, I\'m passing you to the team.', 'Lamento eso. Esto lo debe ver una persona, te paso con el equipo.')]] },
    { id: 3, n: 'Ana P.', last: t('Order #A-101 confirmed', 'Pedido #A-101 confirmado'), tm: '9:10', st: 'done', u: 0,
      msgs: [['u', t('Same as last week please', 'Lo mismo que la semana pasada, por favor')], ['b', t('Done: rice, eggs and coffee. Total $23. Confirm?', 'Listo: arroz, huevos y café. Total $23. ¿Confirmas?')], ['u', t('Yes', 'Sí')], ['b', t('Order #A-101 confirmed ✅', 'Pedido #A-101 confirmado ✅')]] }
  ];
  var STAT = { bot: [t('Agent replying', 'Agente respondiendo'), 'g'], wait: [t('Needs a person', 'Necesita una persona'), 'a'], done: [t('Resolved', 'Resuelto'), 'm'], human: [t('You', 'Tú'), 'v'] };

  var ORDERS = [
    { id: 'A-104', n: 'María G.', tot: 31, col: 0 }, { id: 'A-103', n: 'José T.', tot: 18, col: 0 },
    { id: 'A-102', n: 'Camila R.', tot: 15, col: 1 }, { id: 'A-101', n: 'Ana P.', tot: 23, col: 2 }
  ];
  var COLS = [t('New', 'Nuevos'), t('Preparing', 'Preparando'), t('On the way', 'En camino')];

  var SWITCHES = [
    [t('WhatsApp agent', 'Agente de WhatsApp'), t('Replies to customers', 'Responde a los clientes'), true],
    [t('Orders from the website', 'Pedidos desde la web'), t('Checkout opens WhatsApp', 'El pago abre WhatsApp'), true],
    [t('Order alerts', 'Avisos de pedido'), t('A push to the team phone', 'Un aviso al teléfono del equipo'), true],
    [t('Greeting message', 'Mensaje de bienvenida'), t('First message of the day', 'Primer mensaje del día'), false],
    [t('Delivery', 'Entregas'), t('Pause when the team is closed', 'Pausa si el equipo cerró'), true]
  ];

  var PACK = [['🥑', { es: 'Aguacates', en: 'Avocados', fr: 'Avocats', ht: 'Zaboka' }, 2], ['🍚', { es: 'Arroz 5 lb', en: 'Rice 5 lb', fr: 'Riz 5 lb', ht: 'Diri 5 lb' }, 1], ['🥚', { es: 'Huevos 30', en: 'Eggs 30', fr: 'Œufs 30', ht: 'Ze 30' }, 1]];
  var LANGS = { es: ['', 'Cantidad', 'Siguiente'], en: ['', 'Quantity', 'Next'], fr: ['', 'Quantité', 'Suivant'], ht: ['', 'Kantite', 'Pwochen'] };

  function mount(root) {
    var host = root.querySelector('[data-panel]'); if (!host) return;
    var S = { view: 'chats', open: { wa: true, sales: false, ops: false }, q: '', chat: 1, chats: JSON.parse(JSON.stringify(CHATS)), sw: SWITCHES.map(function (s) { return s[2]; }), orders: ORDERS.map(function (o) { return Object.assign({}, o); }), pk: 0, plang: ES ? 'es' : 'en', menu: false };

    function badge(g) { var n = 0; g.items.forEach(function (i) { if (i.id === 'chats') n += S.chats.filter(function (c) { return c.st === 'wait' || c.u; }).length; else if (i.b && i.id === 'orders') n += S.orders.filter(function (o) { return o.col === 0; }).length; }); return n; }

    function side() {
      var q = S.q.trim().toLowerCase(), h = '<div class="p-search"><input type="search" data-q placeholder="' + t('Search the panel', 'Buscar en el panel') + '" value="' + esc(S.q) + '" aria-label="' + t('Search the panel', 'Buscar en el panel') + '"></div>' +
        '<div class="p-tools"><button type="button" data-all="1">' + t('Expand all', 'Abrir todo') + '</button><button type="button" data-all="0">' + t('Collapse all', 'Cerrar todo') + '</button></div>';
      GROUPS.forEach(function (g) {
        var items = g.items.filter(function (i) { return !q || i.n.toLowerCase().indexOf(q) > -1 || g.name.toLowerCase().indexOf(q) > -1; });
        if (!items.length) return;
        var open = q ? true : S.open[g.id], n = badge(g);
        h += '<div class="p-grp' + (open ? ' open' : '') + '"><button type="button" class="p-gh" data-g="' + g.id + '" aria-expanded="' + open + '"><span>' + esc(g.name) + '</span>' + (n && !open ? '<b class="p-n">' + n + '</b>' : '') + '<em>' + ic('chev') + '</em></button><div class="p-gi"><div>' +
          items.map(function (i) {
            var bn = i.id === 'chats' ? S.chats.filter(function (c) { return c.u || c.st === 'wait'; }).length : (i.id === 'orders' ? S.orders.filter(function (o) { return o.col === 0; }).length : 0);
            return '<button type="button" class="p-it' + (S.view === i.id ? ' on' : '') + '" data-v="' + i.id + '">' + ic(i.i) + '<span>' + esc(i.n) + '</span>' + (bn ? '<b class="p-n">' + bn + '</b>' : '') + '</button>';
          }).join('') + '</div></div></div>';
      });
      if (!GROUPS.some(function (g) { return g.items.some(function (i) { return !q || i.n.toLowerCase().indexOf(q) > -1 || g.name.toLowerCase().indexOf(q) > -1; }); })) h += '<p class="p-none">' + t('Nothing matches.', 'Nada coincide.') + '</p>';
      return h;
    }

    function chatsView() {
      var cur = S.chats.filter(function (c) { return c.id === S.chat; })[0] || S.chats[0];
      var list = S.chats.map(function (c) { var s = STAT[c.st];
        return '<button type="button" class="p-ch' + (c.id === cur.id ? ' on' : '') + '" data-c="' + c.id + '"><i class="p-av">' + esc(c.n[0]) + '</i><div><b>' + esc(c.n) + '</b><small>' + esc(c.last) + '</small></div><span class="p-tm">' + c.tm + (c.u ? '<u></u>' : '') + '</span><span class="p-st ' + s[1] + '">' + esc(s[0]) + '</span></button>'; }).join('');
      var s2 = STAT[cur.st];
      var msgs = cur.msgs.map(function (m) { return '<div class="p-m ' + (m[0] === 'u' ? 'in' : (m[0] === 'h' ? 'me' : 'bot')) + '">' + (m[0] === 'b' ? '<small>' + t('Agent', 'Agente') + '</small>' : (m[0] === 'h' ? '<small>' + t('You', 'Tú') + '</small>' : '')) + esc(m[1]) + '</div>'; }).join('');
      var foot = cur.st === 'human'
        ? '<div class="p-reply"><span>' + t('You are replying. The agent is paused for this chat.', 'Estás respondiendo. El agente está en pausa en este chat.') + '</span><button type="button" data-return="1">' + t('Give back to agent', 'Devolver al agente') + '</button></div>'
        : '<div class="p-reply"><span>' + (cur.st === 'bot' ? t('The agent is replying. Step in any time.', 'El agente está respondiendo. Entra cuando quieras.') : t('Waiting for a person.', 'Esperando a una persona.')) + '</span><button type="button" class="hot" data-take="1">' + t('Take over', 'Tomar el chat') + '</button></div>';
      return '<div class="p-split"><div class="p-list">' + list + '</div><div class="p-thread"><div class="p-th"><i class="p-av">' + esc(cur.n[0]) + '</i><b>' + esc(cur.n) + '</b><span class="p-st ' + s2[1] + '">' + esc(s2[0]) + '</span></div><div class="p-msgs">' + msgs + '</div>' + foot + '</div></div>';
    }
    function ordersView() {
      return '<div class="p-board">' + COLS.map(function (c, ci) {
        var os = S.orders.filter(function (o) { return o.col === ci; });
        return '<div class="p-col"><h4>' + esc(c) + '<em>' + os.length + '</em></h4>' + (os.map(function (o) {
          return '<div class="p-oc"><b>#' + o.id + '</b><span>' + esc(o.n) + '</span><strong>$' + o.tot + '</strong>' + (ci < 2 ? '<button type="button" data-adv="' + o.id + '">' + (ci === 0 ? t('Start preparing', 'Empezar a preparar') : t('Send with driver', 'Enviar con repartidor')) + ' →</button>' : '<small>🛵 ' + t('Live on the map', 'En vivo en el mapa') + '</small>') + '</div>';
        }).join('') || '<p class="p-empty">' + t('Nothing here', 'Nada aquí') + '</p>') + '</div>';
      }).join('') + '</div>';
    }
    function swView() {
      return '<div class="p-sw">' + SWITCHES.map(function (s, i) { return '<div class="p-swr"><div><b>' + esc(s[0]) + '</b><small>' + esc(s[1]) + '</small></div><button type="button" role="switch" aria-checked="' + S.sw[i] + '" class="p-tg' + (S.sw[i] ? ' on' : '') + '" data-sw="' + i + '"><i></i></button></div>'; }).join('') + '</div>';
    }
    function packView() {
      var it = PACK[S.pk], L = LANGS[S.plang];
      return '<div class="p-pack"><div class="p-pl">' + Object.keys(LANGS).map(function (k) { return '<button type="button" data-pl="' + k + '"' + (S.plang === k ? ' class="on"' : '') + '>' + k.toUpperCase() + '</button>'; }).join('') + '</div>' +
        '<div class="p-pc"><div class="p-ph">' + it[0] + '</div><div class="p-pn">' + esc(it[1][S.plang]) + '</div><small>' + esc(L[1]) + '</small><div class="p-pq">' + it[2] + '</div><div class="p-prog">' + PACK.map(function (_, i) { return '<i class="' + (i < S.pk ? 'ok' : (i === S.pk ? 'on' : '')) + '"></i>'; }).join('') + '</div>' +
        '<button type="button" class="hot" data-next="1">' + (S.pk < PACK.length - 1 ? esc(L[2]) + ' →' : '✓ ' + t('Order packed', 'Pedido empacado')) + '</button></div><p class="p-hint">' + t('One item at a time: photo, big quantity, in your team\'s language.', 'Un artículo a la vez: foto, cantidad grande, en el idioma del equipo.') + '</p></div>';
    }
    function driversView() {
      return '<div class="p-drv"><div class="d-map p-map"><svg viewBox="0 0 280 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40h280M0 105h280M70 0v150M190 0v150" stroke="currentColor" stroke-opacity=".1" stroke-width="10"/><path d="M30 125 C 80 120, 70 60, 130 62 S 210 30, 250 24" fill="none" stroke="#B426EB" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/><circle cx="30" cy="125" r="6" fill="#F3F0F9"/><circle class="d-pulse" cx="130" cy="62" r="9" fill="#B426EB"/><circle cx="250" cy="24" r="6" fill="none" stroke="#F3F0F9" stroke-width="3"/></svg></div>' +
        '<div class="p-dl"><div><i class="p-av">🛵</i><div><b>' + t('Driver 1', 'Repartidor 1') + '</b><small>' + t('Order #A-101 · live GPS', 'Pedido #A-101 · GPS en vivo') + '</small></div><span class="p-st g">' + t('On the way', 'En camino') + '</span></div>' +
        '<div><i class="p-av">🛵</i><div><b>' + t('Driver 2', 'Repartidor 2') + '</b><small>' + t('Free', 'Libre') + '</small></div><button type="button" class="p-mini" data-flash="1">' + t('Assign order', 'Asignar pedido') + '</button></div></div></div>';
    }
    var TITLES = { chats: t('Conversations', 'Conversaciones'), sw: t('Switches', 'Interruptores'), orders: t('Orders', 'Pedidos'), pack: t('Packing', 'Empaque'), drivers: t('Drivers', 'Repartidores') };
    function main() { return { chats: chatsView, sw: swView, orders: ordersView, pack: packView, drivers: driversView }[S.view](); }

    function render() {
      var keepQ = document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-q');
      host.innerHTML = '<div class="p-win"><div class="p-bar"><i></i><i></i><i></i><span>' + t('Operations panel', 'Panel de operaciones') + ' · <em>' + t('sample', 'ejemplo') + '</em></span><button type="button" class="p-burger" data-menu="1" aria-label="Menu">☰</button></div>' +
        '<div class="p-body' + (S.menu ? ' menu' : '') + '"><nav class="p-side" aria-label="' + t('Panel sections', 'Secciones del panel') + '">' + side() + '</nav><section class="p-main"><h3>' + esc(TITLES[S.view]) + '</h3>' + main() + '</section></div></div>';
      if (keepQ) { var q = host.querySelector('[data-q]'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
    }
    host.addEventListener('input', function (e) { if (e.target.hasAttribute('data-q')) { S.q = e.target.value; render(); } });
    host.addEventListener('click', function (e) {
      var el;
      if ((el = e.target.closest('[data-g]'))) { S.open[el.dataset.g] = !S.open[el.dataset.g]; render(); return; }
      if ((el = e.target.closest('[data-all]'))) { var o = el.dataset.all === '1'; GROUPS.forEach(function (g) { S.open[g.id] = o; }); render(); return; }
      if ((el = e.target.closest('[data-v]'))) { S.view = el.dataset.v; S.menu = false; render(); return; }
      if (e.target.closest('[data-menu]')) { S.menu = !S.menu; render(); return; }
      if ((el = e.target.closest('[data-c]'))) { S.chat = +el.dataset.c; S.chats.forEach(function (c) { if (c.id === S.chat) c.u = 0; }); render(); return; }
      var cur = S.chats.filter(function (c) { return c.id === S.chat; })[0];
      if (e.target.closest('[data-take]')) { cur.st = 'human'; cur.msgs.push(['h', t('Hi, this is the team. I\'m taking it from here.', 'Hola, soy del equipo. Sigo yo desde aquí.')]); cur.last = t('You: I\'m taking it from here', 'Tú: sigo yo desde aquí'); render(); return; }
      if (e.target.closest('[data-return]')) { cur.st = 'bot'; render(); return; }
      if ((el = e.target.closest('[data-adv]'))) { S.orders.forEach(function (o) { if (o.id === el.dataset.adv) o.col++; }); render(); return; }
      if ((el = e.target.closest('[data-sw]'))) { var i = +el.dataset.sw; S.sw[i] = !S.sw[i]; render(); return; }
      if ((el = e.target.closest('[data-pl]'))) { S.plang = el.dataset.pl; render(); return; }
      if (e.target.closest('[data-next]')) { S.pk = S.pk < PACK.length - 1 ? S.pk + 1 : 0; render(); return; }
      if ((el = e.target.closest('[data-flash]'))) { el.textContent = '✓ ' + t('Assigned', 'Asignado'); el.disabled = true; }
    });
    render();
  }
  document.querySelectorAll('[data-widget="panel"]').forEach(mount);
})();
