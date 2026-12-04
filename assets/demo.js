/* ALETHY · Demo de tienda / reservas con flujo completo (explorar → carrito → confirmación).
   Todas las marcas, productos y precios son ejemplos ficticios. Uso: AlethyDemo.mount(root, {keys:[...], custom:true, start:'grocery'}). */
(function () {
  var ES = (document.documentElement.lang || 'en').slice(0, 2) === 'es';
  function t(en, es) { return ES ? es : en; }
  var CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>';
  var WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';

  var D = {
    electronics: { group: 'p', tab: t('Electronics', 'Electrónica'), name: 'VOLTIQ', mark: 'V', font: "'Space Grotesk',system-ui,sans-serif", ls: '.04em',
      bg: '#0B0F14', fg: '#E8F0FF', card: '#151C26', img: '#1E2836', b: '#2F80FF', r: 8, layout: 'grid', kind: 'order',
      banner: [t('New week, new tech', 'Semana de tecnología'), t('Free next-day delivery over $50', 'Envío gratis al día siguiente desde $50')],
      chips: [t('All', 'Todo'), t('Audio', 'Audio'), t('Phones', 'Celulares'), t('Gaming', 'Gaming')],
      items: [['🎧', t('Wireless earbuds', 'Audífonos inalámbricos'), 49], ['🔌', t('65W fast charger', 'Cargador rápido 65W'), 25], ['⌚', t('Smartwatch', 'Reloj inteligente'), 89], ['📷', t('4K action camera', 'Cámara 4K'), 129]],
      cta: t('Checkout', 'Pagar'), done: t('Order placed', 'Pedido recibido'), how: t('Paid by card or transfer · tracking link by email', 'Pago con tarjeta o transferencia · enlace de rastreo por correo') },
    cosmetics: { group: 'p', tab: t('Cosmetics', 'Cosméticos'), name: 'Nácar', mark: 'N', font: "'Playfair Display',Georgia,serif",
      bg: '#FBF3EF', fg: '#3A2A2A', card: '#FFFFFF', img: '#F3DCD6', b: '#C27C88', r: 22, layout: 'carousel', round: true, kind: 'order', wa: true,
      banner: [t('Glow, the gentle way', 'Brilla, suavemente'), t('Find your routine in 3 questions', 'Tu rutina en 3 preguntas')],
      chips: [t('Skincare', 'Piel'), t('Lips', 'Labios'), t('Sun', 'Sol'), t('Sets', 'Kits')],
      items: [['🧴', t('Vitamin C serum', 'Sérum vitamina C'), 28], ['💄', t('Lip oil', 'Aceite de labios'), 14], ['🫙', t('Clay mask', 'Mascarilla de arcilla'), 19], ['☀️', 'SPF 50', 22]],
      cta: t('Send order to our beauty advisor', 'Enviar pedido a la asesora'), done: t('Sent to your advisor', 'Enviado a tu asesora'), how: t('Your advisor confirms it on WhatsApp', 'Tu asesora lo confirma por WhatsApp') },
    grocery: { group: 'p', tab: t('Grocery', 'Supermercado'), name: 'La Despensa', mark: 'D', font: "'Nunito',system-ui,sans-serif",
      bg: '#F6FBF4', fg: '#1E3A1E', card: '#FFFFFF', img: '#E3F2DE', b: '#2E9E4F', r: 14, layout: 'list', kind: 'order', wa: true,
      banner: [t('Your weekly shop, delivered', 'Tu compra de la semana, a domicilio'), t('Order on WhatsApp or here', 'Pide por WhatsApp o aquí')],
      chips: [t('Produce', 'Frutas'), t('Pantry', 'Despensa'), t('Dairy', 'Lácteos'), t('Boxes', 'Cajas')],
      items: [['🥑', t('Avocados', 'Aguacates'), 3, t('2 units', '2 unidades')], ['🍅', t('Tomatoes', 'Tomates'), 2, '1 lb'], ['🥭', 'Mango', 4, t('3 units', '3 unidades')], ['🥚', t('Eggs', 'Huevos'), 8, t('30 units', '30 unidades')], ['☕', t('Ground coffee', 'Café molido'), 9, '1 lb'], ['🥖', t('Fresh baguette', 'Baguette fresca'), 2, t('Baked today', 'Horneada hoy')]],
      cta: t('Send order on WhatsApp', 'Enviar pedido por WhatsApp'), done: t('Order sent', 'Pedido enviado'), how: t('The WhatsApp agent confirms it and the driver is on the map', 'El agente de WhatsApp lo confirma y el repartidor sale en el mapa') },
    bakery: { group: 'p', tab: t('Bakery', 'Panadería'), name: 'Miga & Co.', mark: 'M', font: "'Fraunces',Georgia,serif",
      bg: '#FFF6E9', fg: '#4A2E1A', card: '#FFFFFF', img: '#F8E2C4', b: '#D9822B', r: 20, layout: 'grid', kind: 'order',
      banner: [t('Baked this morning', 'Horneado esta mañana'), t('Cakes: order 48 h ahead', 'Bizcochos: pide con 48 h')],
      chips: [t('Bread', 'Pan'), t('Pastry', 'Repostería'), t('Cakes', 'Bizcochos'), t('Pre-order', 'Encargos')],
      items: [['🥐', 'Croissant', 3], ['🍞', t('Sourdough loaf', 'Pan de masa madre'), 8], ['🎂', t('Birthday cake', 'Bizcocho de cumpleaños'), 35], ['🧁', t('Cinnamon roll', 'Rol de canela'), 4], ['🥖', 'Baguette', 2], ['🍪', t('Butter cookies', 'Galletas de mantequilla'), 5]],
      cta: t('Reserve for pickup', 'Reservar para recoger'), done: t('Reserved for pickup', 'Reservado para recoger'), how: t('Ready at the counter, with your name on it', 'Listo en el mostrador, con tu nombre') },
    salon: { group: 's', tab: t('Beauty salon', 'Salón de belleza'), name: 'Studio Sena', mark: 'S', font: "'Cormorant Garamond',Georgia,serif", ls: '.02em',
      bg: '#F4F1EC', fg: '#222222', card: '#FFFFFF', img: '#E7DED3', b: '#8C6A4F', r: 14, layout: 'book', kind: 'book',
      banner: [t('Book your moment', 'Reserva tu momento'), t('Reminders on WhatsApp', 'Recordatorios por WhatsApp')],
      items: [['✂️', t('Cut & style', 'Corte y peinado'), 45, '60 min'], ['🎨', t('Color', 'Color'), 90, '120 min'], ['💅', t('Manicure', 'Manicura'), 25, '45 min']],
      slots: ['10:00', '11:30', '2:00', '4:30'], cta: t('Confirm booking', 'Confirmar cita'), done: t('Booking confirmed', 'Cita confirmada'), how: t('Confirmation and reminder on WhatsApp', 'Confirmación y recordatorio por WhatsApp') },
    barber: { group: 's', tab: t('Barbershop', 'Barbería'), name: 'Filo Barber Club', mark: 'F', font: "'Bebas Neue',Impact,sans-serif", ls: '.06em',
      bg: '#121212', fg: '#F2F2F2', card: '#1D1D1D', img: '#2A2A2A', b: '#E63946', r: 0, layout: 'book', kind: 'book',
      banner: [t('Sharp. On time.', 'Nítido. A tiempo.'), t('Pick your barber and hour', 'Elige barbero y hora')],
      items: [['💈', t('Skin fade', 'Degradado'), 20, '40 min'], ['🧔', t('Beard trim', 'Barba'), 12, '20 min'], ['⚡', t('Cut + beard', 'Corte + barba'), 28, '60 min']],
      slots: ['9:00', '10:40', '1:20', '5:00'], cta: t('Book chair', 'Reservar silla'), done: t('Chair booked', 'Silla reservada'), how: t('Confirmation and reminder on WhatsApp', 'Confirmación y recordatorio por WhatsApp') },
    restaurant: { group: 's', tab: t('Restaurant', 'Restaurante'), name: 'Brasa 27', mark: 'B', font: "'DM Serif Display',Georgia,serif",
      bg: '#1B1410', fg: '#F7EBDD', card: '#271D17', img: '#3A2B21', b: '#E07A3F', r: 12, layout: 'list', kind: 'order',
      banner: [t('Wood-fired, every night', 'A la brasa, cada noche'), t('Order delivery or reserve a table', 'Delivery o reserva tu mesa')],
      chips: [t('Grill', 'Parrilla'), t('Starters', 'Entradas'), t('Drinks', 'Bebidas'), t('Desserts', 'Postres')],
      items: [['🍗', t('Grilled chicken', 'Pollo a la brasa'), 14, t('With two sides', 'Con dos acompañantes')], ['🥩', 'Churrasco', 22, '8 oz'], ['🥗', t('House salad', 'Ensalada de la casa'), 9, t('Vegetarian', 'Vegetariana')], ['🍰', t('Chocolate dessert', 'Postre de chocolate'), 7, t('Made here', 'Hecho aquí')], ['🍹', t('House cocktail', 'Cóctel de la casa'), 8, t('Fresh fruit', 'Con fruta fresca')]],
      cta: t('Send my order', 'Enviar mi pedido'), done: t('Order received', 'Pedido recibido'), how: t('Delivery or pickup, no commission on your orders', 'Delivery o recogida, sin comisión por tus pedidos') },
    fastfood: { group: 's', tab: t('Fast food', 'Comida rápida'), name: 'Mordida', mark: 'M', font: "'Lilita One',system-ui,sans-serif", ls: '.01em',
      bg: '#FFD23F', fg: '#1D1D1D', card: '#FFF3C4', img: '#FFFFFF', b: '#E4002B', r: 18, layout: 'grid', kind: 'order',
      banner: [t('Combo of the day', 'Combo del día'), t('Ready in 15 min or pick it up', 'Listo en 15 min o recógelo')],
      chips: [t('Combos', 'Combos'), t('Burgers', 'Burgers'), t('Wings', 'Alitas'), t('Shakes', 'Batidas')],
      items: [['🍔', t('Classic combo', 'Combo clásico'), 9], ['🍗', t('8 crispy wings', '8 alitas crujientes'), 8], ['🍟', t('Large fries', 'Papas grandes'), 3], ['🥤', t('Shake', 'Batida'), 4]],
      cta: t('Order now', 'Pedir ahora'), done: t('Order in the kitchen', 'Pedido en cocina'), how: t('Pickup or delivery, with status updates', 'Recogida o delivery, con avisos de estado') },
    delivery: { group: 's', tab: t('Delivery company', 'Empresa de delivery'), name: 'Ruta Express', mark: 'R', font: "'Archivo',system-ui,sans-serif", ls: '.01em',
      bg: '#F2F5FA', fg: '#0F1B2D', card: '#FFFFFF', img: '#DCE6F5', b: '#FF6B00', r: 12, layout: 'track', kind: 'track',
      banner: [t('Live tracking', 'Rastreo en vivo'), t('Packages from $5 in the city', 'Paquetes desde $5 en la ciudad')],
      cta: t('Send a package', 'Enviar un paquete'), done: t('Pickup requested', 'Recogida solicitada'), how: t('Follow your driver live on the map', 'Sigue a tu repartidor en vivo en el mapa') }
  };
  D.dental = { group: 's', tab: t('Dental office', 'Clínica dental'), name: 'Sonrisa Dental', mark: 'S', font: "'Nunito',system-ui,sans-serif",
      bg: '#F2FAFA', fg: '#12343B', card: '#FFFFFF', img: '#D7EEF0', b: '#14A3A8', r: 16, layout: 'book', kind: 'book',
      banner: [t('Book your visit in 30 seconds', 'Reserva tu cita en 30 segundos'), t('Reminders on WhatsApp', 'Recordatorios por WhatsApp')],
      items: [['🦷', t('Cleaning & check-up', 'Limpieza y revisión'), 45, '45 min'], ['✨', t('Whitening consult', 'Consulta de blanqueamiento'), 30, '30 min'], ['🧒', t('Kids check-up', 'Revisión infantil'), 35, '30 min']],
      slots: ['8:30', '10:00', '1:30', '4:00'], cta: t('Confirm appointment', 'Confirmar cita'), done: t('Appointment confirmed', 'Cita confirmada'), how: t('Confirmation and reminder on WhatsApp', 'Confirmación y recordatorio por WhatsApp') };
  D.delivery.pre = true;
  // Fotos (Pexels, licencia gratuita): hero del encabezado y una por producto o servicio. Los nombres son archivos de /assets/media/.
  var PH = {
    electronics: ['h-electronics', ['i-earbuds', 'i-charger', 'i-smartwatch', 'i-actioncam']],
    cosmetics: ['skincare-display', ['i-serum', 'i-lipoil', 'i-claymask', 'i-spf']],
    grocery: ['grocery-smile', ['i-avocados', 'i-tomatoes', 'i-mango', 'i-eggs', 'i-coffee', 'i-baguette']],
    bakery: ['bakery-croissants', ['i-croissant', 'i-sourdough', 'i-cake', 'i-cinnamon', 'i-baguette', 'i-cookies']],
    salon: ['h-salon', ['i-salon-cut', 'i-salon-color', 'i-salon-mani']],
    barber: ['barber-modern', ['i-fade', 'i-beard', 'i-cutbeard']],
    restaurant: ['h-restaurant-grill', ['i-chicken', 'i-steak', 'i-salad', 'i-dessert', 'i-cocktail']],
    fastfood: ['i-burger', ['i-burger', 'i-wings', 'i-fries', 'i-shake']],
    delivery: ['courier-thermal', []],
    dental: ['dental-mirror', ['i-dental-clean', 'i-dental-white', 'i-dental-kids']]
  };
  Object.keys(PH).forEach(function (k) { D[k].hero = PH[k][0]; D[k].ph = PH[k][1]; });
  function img(name) { return '/assets/media/' + name + '-sm.webp'; }
  // Clips de fondo del encabezado (Pexels, licencia gratuita). Rutas literales para que la compilación los copie.
  var VID = {
    grocery: '/assets/media/v-grocery.mp4', restaurant: '/assets/media/v-restaurant.mp4', bakery: '/assets/media/v-bakery-display.mp4',
    barber: '/assets/media/v-barber-shop.mp4', salon: '/assets/media/v-salon.mp4', dental: '/assets/media/v-dentist-talk.mp4',
    cosmetics: '/assets/media/v-skincare.mp4', fastfood: '/assets/media/v-burger.mp4', delivery: '/assets/media/v-courier.mp4',
    electronics: '/assets/media/v-shop-online.mp4'
  };
  var CALM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vcache = {};
  // Un solo <video> por negocio: se vuelve a colgar tras cada render, así no se reinicia cuando escribes el nombre o cambias de pestaña.
  function heroVideo(key) {
    if (CALM || !VID[key]) return null;
    if (!vcache[key]) {
      var v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.preload = 'auto'; v.src = VID[key];
      vcache[key] = v;
    }
    return vcache[key];
  }
  function thumb(d, i, emoji) { return d.ph && d.ph[i] ? '<img class="d-th" src="' + img(d.ph[i]) + '" alt="">' : emoji; }
  function pic(d, i, emoji) { return d.ph && d.ph[i] ? '<img src="' + img(d.ph[i]) + '" alt="" loading="lazy" decoding="async">' : emoji; }

  function onColor(hex) {
    var c = hex.replace('#', ''); var r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 160 ? '#111111' : '#FFFFFF';
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); }
  function money(n) { return '$' + n; }

  var MAP = '<div class="d-map"><svg viewBox="0 0 280 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40h280M0 105h280M70 0v150M190 0v150" stroke="currentColor" stroke-opacity=".08" stroke-width="10"/><path d="M30 125 C 80 120, 70 60, 130 62 S 210 30, 250 24" fill="none" stroke="var(--d-b)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/><circle cx="30" cy="125" r="6" fill="var(--d-fg)"/><circle class="d-pulse" cx="130" cy="62" r="9" fill="var(--d-b)"/><circle cx="250" cy="24" r="6" fill="none" stroke="var(--d-fg)" stroke-width="3"/></svg></div>';

  function mount(root, opts) {
    opts = opts || {};
    var phone = root.querySelector('[data-demo-screen]');
    var tabsEl = root.querySelector('[data-demo-tabs]');
    if (!phone) return;
    var keys = opts.keys || Object.keys(D);
    var S = { key: opts.start && D[opts.start] ? opts.start : keys[0], name: '', color: '', radius: null, view: 'home', cart: {}, svc: 0, slot: 1 };

    function count() { var n = 0; for (var k in S.cart) n += S.cart[k]; return n; }
    function total() { var d = D[S.key], s = 0; for (var k in S.cart) s += S.cart[k] * d.items[k][2]; return s; }

    function itemCard(it, i, odd) {
      var q = S.cart[i] || 0, d = D[S.key];
      return '<div class="v-card' + (odd && i === 0 ? ' feat' : '') + '">' + pic(d, i, '<span class="v-emo">' + it[0] + '</span>') +
        '<div class="v-t"><b>' + esc(it[1]) + '</b>' + (it[3] ? '<small>' + esc(it[3]) + '</small>' : '') + '</div>' +
        '<span class="v-price">' + money(it[2]) + '</span>' +
        '<button type="button" class="v-add' + (q ? ' on' : '') + '" data-add="' + i + '" aria-label="' + t('Add ', 'Agregar ') + esc(it[1]) + '">' + (q ? q : '+') + '</button></div>';
    }
    function homeBody(d) {
      var h = '<div class="d-hero"><img class="d-hero-img" src="' + img(d.hero) + '" alt="" decoding="async"><div class="d-hero-vid" data-hero="' + S.key + '"></div>' +
        '<div class="d-hero-t"><b>' + esc(d.banner[0]) + '</b><span>' + esc(d.banner[1]) + '</span></div></div>';
      if (d.chips) h += '<div class="d-chips">' + d.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>';
      if (d.kind === 'order' && d.layout !== 'track') {
        var odd = d.items.length % 2 === 1;
        h += '<div class="v-grid">' + d.items.map(function (it, i) { return itemCard(it, i, odd); }).join('') + '</div>';
      }
      if (d.layout === 'book') {
        h += '<div class="d-h">' + t('Choose a service', 'Elige un servicio') + '</div><div class="v-svcs">' + d.items.map(function (it, i) {
          return '<button type="button" class="v-svc' + (i === S.svc ? ' on' : '') + '" data-svc="' + i + '">' + pic(d, i, '<span class="v-emo">' + it[0] + '</span>') +
            '<span class="v-t"><b>' + esc(it[1]) + '</b><small>' + esc(it[3]) + '</small></span><span class="v-price">' + money(it[2]) + '</span><i class="v-tick">' + CHECK + '</i></button>';
        }).join('') + '</div>';
        h += '<div class="d-h">' + t('Today', 'Hoy') + '</div><div class="d-slots">' + d.slots.map(function (s, i) { return '<button type="button" data-slot="' + i + '"' + (i === S.slot ? ' class="on"' : '') + '>' + s + '</button>'; }).join('') + '</div>';
      }
      if (d.layout === 'track') {
        h += MAP + '<div class="d-steps"><div class="ok"><i></i>' + t('Picked up', 'Recogido') + '</div><div class="ok"><i></i>' + t('On the way · 12 min', 'En camino · 12 min') + '</div><div><i></i>' + t('Delivered', 'Entregado') + '</div></div>' +
          '<div class="d-driver"><div class="av">🛵</div><div><b>' + t('Your driver', 'Tu repartidor') + '</b><br>' + t('Live GPS · message on WhatsApp', 'GPS en vivo · escríbele por WhatsApp') + '</div></div>';
      }
      return h;
    }
    function cartBody(d) {
      var rows = Object.keys(S.cart).map(function (k) {
        var it = d.items[k], q = S.cart[k];
        return '<div class="d-line"><span>' + thumb(d, k, it[0]) + ' ' + q + ' × ' + esc(it[1]) + '</span><b>' + money(q * it[2]) + '</b></div>';
      }).join('');
      return '<button type="button" class="d-back" data-go="home">‹ ' + t('Back', 'Volver') + '</button><div class="d-h">' + t('Your order', 'Tu pedido') + '</div><div class="d-lines">' + rows +
        '<div class="d-line d-total"><span>' + t('Total', 'Total') + '</span><b>' + money(total()) + '</b></div></div>';
    }
    function doneBody(d) {
      var h = '<div class="d-ok"><i>' + CHECK + '</i><b>' + esc(d.done) + '</b><span>' + esc(d.how) + '</span></div>';
      if (d.kind === 'book') {
        var it = d.items[S.svc];
        h += '<div class="d-lines"><div class="d-line"><span>' + thumb(d, S.svc, it[0]) + ' ' + esc(it[1]) + '</span><b>' + money(it[2]) + '</b></div><div class="d-line"><span>' + t('Today', 'Hoy') + '</span><b>' + d.slots[S.slot] + '</b></div></div>';
        h += '<div class="d-msg"><small>WhatsApp</small>' + esc(t('Confirmed: ', 'Confirmada: ') + it[1] + ' · ' + t('today', 'hoy') + ' ' + d.slots[S.slot] + '. ' + t('We\'ll remind you before your time.', 'Te recordaremos antes de tu hora.')) + '</div>';
      } else if (d.kind === 'track') {
        h += MAP;
      } else {
        var rows = Object.keys(S.cart).map(function (k) { return S.cart[k] + ' × ' + d.items[k][1]; }).join(', ');
        h += '<div class="d-lines"><div class="d-line d-total"><span>' + esc(rows) + '</span><b>' + money(total()) + '</b></div></div>';
        if (d.wa) h += '<div class="d-msg"><small>WhatsApp</small>' + esc(t('Hi! I\'d like: ', 'Hola, quiero: ') + rows + ' · ' + t('Total', 'Total') + ' ' + money(total())) + '</div>';
      }
      return h + '<button type="button" class="d-back d-again" data-go="reset">↺ ' + t('Start over', 'Empezar de nuevo') + '</button>';
    }
    function ctaLabel(d) {
      if (S.view === 'cart') return d.cta;
      if (S.view === 'done') return '';
      if (d.kind === 'order' && count()) return d.cta + ' · ' + money(total());
      return d.cta;
    }

    function render(anim) {
      var d = D[S.key], color = S.color || d.b, r = (S.radius === null ? d.r : S.radius), name = S.name || d.name, s = phone.style;
      s.setProperty('--d-bg', d.bg); s.setProperty('--d-fg', d.fg); s.setProperty('--d-card', d.card); s.setProperty('--d-img', d.img);
      s.setProperty('--d-b', color); s.setProperty('--d-on', onColor(color)); s.setProperty('--d-r', r + 'px');
      s.setProperty('--d-font', d.font); s.setProperty('--d-ls', d.ls || '0');
      phone.className = 'screen' + (d.round ? ' round' : '') + (S.view === 'home' ? ' has-hero' : '');
      var n = count();
      var body = S.view === 'home' ? homeBody(d) : S.view === 'cart' ? cartBody(d) : doneBody(d);
      var cta = ctaLabel(d);
      var hint = (S.view === 'home' && d.kind === 'order' && !n) ? '<div class="d-hint">' + t('Tap + to add something', 'Toca + para agregar algo') + '</div>' : '';
      phone.innerHTML = '<div class="d-top"><div class="d-logo"><i>' + esc((name.trim()[0] || d.mark).toUpperCase()) + '</i>' + esc(name) + '</div>' +
        (d.kind === 'order' ? '<button type="button" class="d-cart" data-go="cart" aria-label="' + t('Open cart', 'Abrir carrito') + '">' + CART + (n ? '<u>' + n + '</u>' : '') + '</button>' : '') + '</div>' +
        '<div class="d-body">' + body + hint + '</div>' +
        (cta ? '<button type="button" class="d-cta' + (d.wa ? ' d-wa' : '') + '" data-cta="1">' + (d.wa ? WA : '') + esc(cta) + '</button>' : '') +
        '<div class="d-foot">' + t('Sample brand · illustrative prices', 'Marca de ejemplo · precios ilustrativos') + '</div>';
      var slot = phone.querySelector('[data-hero]');
      if (slot) { var v = heroVideo(S.key); if (v) { slot.appendChild(v); var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); } }
      phone.setAttribute('aria-label', t('Sample ', 'Ejemplo de ') + d.tab + ': ' + name);
      if (anim) { phone.classList.remove('swap'); void phone.offsetWidth; phone.classList.add('swap'); }
    }

    phone.addEventListener('click', function (e) {
      var d = D[S.key], el;
      if ((el = e.target.closest('[data-add]'))) { var i = +el.dataset.add; S.cart[i] = (S.cart[i] || 0) + 1; render(false); return; }
      if ((el = e.target.closest('[data-dec]'))) { var j = +el.dataset.dec; if (S.cart[j] > 1) S.cart[j]--; else delete S.cart[j]; render(false); return; }
      if ((el = e.target.closest('[data-svc]'))) { S.svc = +el.dataset.svc; render(false); return; }
      if ((el = e.target.closest('[data-slot]'))) { S.slot = +el.dataset.slot; render(false); return; }
      if ((el = e.target.closest('[data-go]'))) {
        var g = el.dataset.go;
        if (g === 'reset') { S.cart = {}; S.view = 'home'; S.svc = 0; S.slot = 1; render(true); return; }
        if (g === 'cart' && !count()) return;
        S.view = g; render(true); return;
      }
      if (e.target.closest('[data-cta]')) {
        if (d.kind === 'order') {
          if (!count()) { S.cart[0] = 1; S.view = 'cart'; render(true); return; }
          S.view = S.view === 'home' ? 'cart' : 'done'; render(true); return;
        }
        S.view = 'done'; render(true);
      }
    });

    // pestañas
    if (tabsEl) {
      var groups = { p: root.querySelector('[data-tabs-p]'), s: root.querySelector('[data-tabs-s]') };
      keys.forEach(function (k) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = D[k].tab; b.setAttribute('role', 'tab'); b.dataset.k = k;
        b.setAttribute('aria-selected', k === S.key ? 'true' : 'false');
        (groups[D[k].group] || tabsEl).appendChild(b);
      });
      tabsEl.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-k]'); if (!b) return;
        S.key = b.dataset.k; S.color = ''; S.radius = null; S.cart = {}; S.view = 'home'; S.svc = 0; S.slot = 1; sync();
        [].forEach.call(tabsEl.querySelectorAll('button[data-k]'), function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        render(true);
      });
    }

    // personalizar
    var nameIn = root.querySelector('[data-cz-name]'), sw = root.querySelector('[data-cz-colors]'), seg = root.querySelector('[data-cz-shape]'), reset = root.querySelector('[data-cz-reset]');
    function sync() {
      if (sw) [].forEach.call(sw.children, function (b) { b.setAttribute('aria-pressed', b.dataset.c === S.color ? 'true' : 'false'); });
      if (seg) [].forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(S.radius) === b.dataset.r ? 'true' : 'false'); });
    }
    if (sw) {
      ['#2F80FF', '#B426EB', '#E4002B', '#2E9E4F', '#D9822B', '#C27C88', '#0F1B2D', '#FFB11A'].forEach(function (c) {
        var b = document.createElement('button'); b.type = 'button'; b.style.background = c; b.dataset.c = c; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', t('Brand color ', 'Color de marca ') + c); sw.appendChild(b);
      });
      sw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; S.color = b.dataset.c; sync(); render(false); });
    }
    if (nameIn) nameIn.addEventListener('input', function () { S.name = nameIn.value.slice(0, 28); render(false); });
    if (seg) seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; S.radius = +b.dataset.r; sync(); render(false); });
    if (reset) reset.addEventListener('click', function () { S.name = ''; S.color = ''; S.radius = null; if (nameIn) nameIn.value = ''; sync(); render(true); });

    render(false);
  }

  window.AlethyDemo = { mount: mount, data: D };
  document.querySelectorAll('[data-widget="shop"]').forEach(function (el) {
    var keys = (el.getAttribute('data-keys') || '').split(',').filter(Boolean);
    mount(el, { keys: keys.length ? keys : null, start: el.getAttribute('data-start') || null });
  });
})();
