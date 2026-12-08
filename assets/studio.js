/* ALETHY · Demo guiado del Studio: tu marca → campaña → primer video → aprobar y programar.
   Todo es de ejemplo (marcas ficticias, sin IA real ni publicación). El Studio real genera desde el perfil de marca del cliente. */
(function () {
  var ES = (document.documentElement.lang || 'en').slice(0, 2) === 'es';
  function t(en, es) { return ES ? es : en; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function onColor(hex) { var c = hex.replace('#', ''); var r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16); return (r * 299 + g * 587 + b * 114) / 1000 > 160 ? '#111' : '#fff'; }

  var IND = {
    grocery: { tab: t('Grocery', 'Supermercado'), name: 'La Despensa', col: '#2E9E4F', e: ['🥑', '🛒', '🛵'], camps: [
      { n: t('Your weekly shop, delivered', 'Tu compra de la semana, a domicilio'), goal: t('More repeat orders', 'Más pedidos repetidos'), cta: t('Order on WhatsApp', 'Pide por WhatsApp'), c: [t('Fresh avocados, picked this week', 'Aguacates frescos, de esta semana'), t('Build your basket in one chat', 'Arma tu compra en un solo chat'), t('At your door today', 'En tu puerta hoy')] },
      { n: t('Fresh Friday', 'Viernes fresco'), goal: t('Fill the weekend', 'Llenar el fin de semana'), cta: t('See the Friday list', 'Ver la lista del viernes'), c: [t('Friday means fresh produce', 'Viernes es de frutas y vegetales frescos'), t('Choose what you need', 'Elige lo que necesitas'), t('We bring it to you', 'Te lo llevamos')] },
      { n: t('Reorder in one tap', 'Repite tu pedido en un toque'), goal: t('Faster second order', 'Segundo pedido más rápido'), cta: t('Repeat my last order', 'Repetir mi último pedido'), c: [t('Same as last week?', '¿Lo mismo que la semana pasada?'), t('Say yes on WhatsApp', 'Di que sí por WhatsApp'), t('Done in seconds', 'Listo en segundos')] }] },
    beauty: { tab: t('Cosmetics', 'Cosméticos'), name: 'Nácar', col: '#C27C88', e: ['🧴', '✨', '☀️'], camps: [
      { n: t('Find your routine in 3 questions', 'Tu rutina en 3 preguntas'), goal: t('More advisor chats', 'Más chats con la asesora'), cta: t('Ask our beauty advisor', 'Pregunta a la asesora'), c: [t('Not sure what your skin needs?', '¿No sabes qué necesita tu piel?'), t('Answer 3 quick questions', 'Responde 3 preguntas rápidas'), t('Get a routine made for you', 'Recibe una rutina para ti')] },
      { n: t('Glow, the gentle way', 'Brilla, suavemente'), goal: t('Launch the serum', 'Lanzar el sérum'), cta: t('Shop the serum', 'Comprar el sérum'), c: [t('Meet the Vitamin C serum', 'Conoce el sérum de vitamina C'), t('One drop, every morning', 'Una gota, cada mañana'), t('Glow without the rush', 'Brillo sin prisa')] },
      { n: t('Sun care every day', 'Protección solar cada día'), goal: t('Cross-sell SPF', 'Vender SPF junto al sérum'), cta: t('Add SPF to my order', 'Agregar SPF a mi pedido'), c: [t('The last step of your routine', 'El último paso de tu rutina'), t('SPF 50, every day', 'SPF 50, cada día'), t('Add it to your order', 'Agrégalo a tu pedido')] }] },
    barber: { tab: t('Barbershop', 'Barbería'), name: 'Filo Barber Club', col: '#E63946', e: ['💈', '✂️', '⏱'], camps: [
      { n: t('Sharp. On time.', 'Nítido. A tiempo.'), goal: t('Fill empty slots', 'Llenar horas vacías'), cta: t('Book your chair', 'Reserva tu silla'), c: [t('A clean fade, on time', 'Un degradado limpio, a tiempo'), t('Pick your barber and hour', 'Elige barbero y hora'), t('Book in one message', 'Reserva en un mensaje')] },
      { n: t('Cut + beard, one price', 'Corte + barba, un precio'), goal: t('Raise the average ticket', 'Subir el ticket promedio'), cta: t('Book cut + beard', 'Reservar corte + barba'), c: [t('Two services, one visit', 'Dos servicios, una visita'), t('Cut and beard in 60 min', 'Corte y barba en 60 min'), t('Book it now', 'Resérvalo ahora')] },
      { n: t('Bring a friend', 'Trae a un amigo'), goal: t('New customers by referral', 'Clientes nuevos por referido'), cta: t('Send this to a friend', 'Envíaselo a un amigo'), c: [t('Good cuts are better shared', 'Los buenos cortes se comparten'), t('Send your friend your link', 'Envíale tu enlace a un amigo'), t('You both get rewarded', 'Los dos reciben una recompensa')] }] }
  };

  // Fotos de ejemplo (Pexels, licencia gratuita) para cada tipo de negocio: una por escena del video.
  var PH = { grocery: ['grocery-smile', 'grocery-phone', 'courier-thermal'], beauty: ['i-serum', 'i-claymask', 'i-spf'], barber: ['i-fade', 'i-beard', 'barber-razor'] };
  function ph(k, i) { return '/assets/media/' + PH[k][i % 3] + '-sm.webp'; }

  function mount(root) {
    var host = root.querySelector('[data-studio]'); if (!host) return;
    var S = { step: 1, ind: 'grocery', name: '', col: '', tone: 'warm', camp: 0, caps: null, cta: '', scene: 0, play: true, items: [{ d: 1, k: 'reel', s: 'ok' }, { d: 3, k: 'carousel', s: 'draft' }, { d: 5, k: 'post', s: 'draft' }], done: false };
    var timer = null;
    var STEPS = [t('Your brand', 'Tu marca'), t('Campaign', 'Campaña'), t('First video', 'Primer video'), t('Approve & schedule', 'Aprobar y programar')];
    var TONES = { warm: t('Warm', 'Cercano'), direct: t('Direct', 'Directo'), premium: t('Premium', 'Premium') };
    var COLS = ['#2E9E4F', '#C27C88', '#E63946', '#B426EB', '#2F80FF', '#D9822B', '#0F1B2D', '#FFB11A'];
    function cur() { return IND[S.ind]; }
    function bname() { return S.name.trim() || cur().name; }
    function bcol() { return S.col || cur().col; }
    function camp() { return cur().camps[S.camp]; }
    function caps() { return S.caps || camp().c; }
    function cta() { return S.cta || camp().cta; }
    function DAYS() { return ES ? ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']; }
    var KIND = { reel: t('Reel', 'Reel'), carousel: t('Carousel', 'Carrusel'), post: t('Post', 'Publicación') };

    function brandChip() { return '<span class="s-logo" style="background:' + bcol() + ';color:' + onColor(bcol()) + '">' + esc((bname()[0] || 'A').toUpperCase()) + '</span>'; }

    function video(small) {
      var c = caps(), sc = S.scene, last = sc === 3, e = cur().e;
      return '<div class="s-vid' + (small ? ' sm' : '') + (last ? ' end' : '') + '" style="--sv:' + bcol() + ';--svo:' + onColor(bcol()) + '">' + (last ? '' : '<img class="s-ph" src="' + ph(S.ind, sc) + '" alt=""><span class="s-sh"></span>') + '<div class="s-prog">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i < sc ? 'ok' : (i === sc ? 'on' : '')) + '"></i>'; }).join('') + '</div>' +
        '<div class="s-vb">' + brandChip() + '<b>' + esc(bname()) + '</b></div>' +
        '<div class="s-scene" data-sc="' + sc + '">' + (last ? '<div class="s-end"><strong>' + esc(bname()) + '</strong><span>' + esc(cta()) + '</span></div>' : '<p class="s-cap">' + esc(c[sc]) + '</p>') + '</div>' +
        '<div class="s-voice">🔊 ' + t('Voice-over · sample', 'Locución · ejemplo') + '</div></div>';
    }

    function body() {
      var h = '';
      if (S.step === 1) {
        h += '<div class="s-two"><div><h4>' + t('Tell us who you are', 'Cuéntanos quién eres') + '</h4><p class="s-p">' + t('The real Studio builds this profile from your website and your voice. Here, try it by hand.', 'El Studio real arma este perfil desde tu sitio y tu voz. Aquí, pruébalo a mano.') + '</p>' +
          '<label>' + t('Business type', 'Tipo de negocio') + '</label><div class="s-chips">' + Object.keys(IND).map(function (k) { return '<button type="button" data-ind="' + k + '" aria-pressed="' + (S.ind === k) + '">' + IND[k].tab + '</button>'; }).join('') + '</div>' +
          '<label for="s-name">' + t('Business name', 'Nombre del negocio') + '</label><input id="s-name" type="text" maxlength="28" data-name value="' + esc(S.name) + '" placeholder="' + esc(cur().name) + '">' +
          '<label>' + t('Brand color', 'Color de marca') + '</label><div class="s-sw">' + COLS.map(function (c) { return '<button type="button" style="background:' + c + '" data-col="' + c + '" aria-pressed="' + (bcol() === c) + '" aria-label="' + c + '"></button>'; }).join('') + '</div>' +
          '<label>' + t('Tone of voice', 'Tono de voz') + '</label><div class="s-chips">' + Object.keys(TONES).map(function (k) { return '<button type="button" data-tone="' + k + '" aria-pressed="' + (S.tone === k) + '">' + TONES[k] + '</button>'; }).join('') + '</div></div>' +
          '<div class="s-brandcard"><img class="s-bc-img" src="' + ph(S.ind, 0) + '" alt=""><div class="s-bc-top">' + brandChip() + '<b>' + esc(bname()) + '</b></div><div class="s-bc-sw"><i style="background:' + bcol() + '"></i><i style="background:#F3F0F9"></i><i style="background:#17132A"></i></div><p>' + t('Voice', 'Voz') + ': <b>' + TONES[S.tone] + '</b></p><p class="s-sm">' + t('Languages', 'Idiomas') + ': ES · EN</p></div></div>';
      } else if (S.step === 2) {
        h += '<h4>' + t('Pick the campaign for your first week', 'Elige la campaña de tu primera semana') + '</h4><p class="s-p">' + t('Three ideas for your kind of business. The agent proposes, you decide.', 'Tres ideas para tu tipo de negocio. El agente propone, tú decides.') + '</p><div class="s-camps">' +
          cur().camps.map(function (c, i) { return '<button type="button" class="s-camp" data-camp="' + i + '" aria-pressed="' + (S.camp === i) + '"><img class="s-ct" src="' + ph(S.ind, i) + '" alt=""><b>' + esc(c.n) + '</b><span class="s-tag">' + esc(c.goal) + '</span><small>' + t('Call to action', 'Llamado a la acción') + ': “' + esc(c.cta) + '”</small><div class="s-mini">' + [1, 3, 5].map(function (d, j) { return '<i>' + DAYS()[d - 1] + '<em>' + [KIND.reel, KIND.carousel, KIND.post][j] + '</em></i>'; }).join('') + '</div></button>'; }).join('') + '</div>';
      } else if (S.step === 3) {
        var c = caps();
        h += '<div class="s-two"><div class="s-vwrap">' + video() + '<div class="s-vc"><button type="button" data-play="1">' + (S.play ? '❚❚ ' + t('Pause', 'Pausar') : '▶ ' + t('Play', 'Reproducir')) + '</button></div></div><div><h4>' + t('Your first video', 'Tu primer video') + '</h4><p class="s-p">' + t('Edit any line. The video updates as you type.', 'Edita cualquier línea. El video cambia mientras escribes.') + '</p>' +
          [0, 1, 2].map(function (i) { return '<label for="s-c' + i + '">' + t('Scene ', 'Escena ') + (i + 1) + '</label><input id="s-c' + i + '" type="text" maxlength="48" data-cap="' + i + '" value="' + esc(c[i]) + '">'; }).join('') +
          '<label for="s-cta">' + t('Final button', 'Botón final') + '</label><input id="s-cta" type="text" maxlength="32" data-cta="1" value="' + esc(cta()) + '"></div></div>';
      } else {
        h += '<div class="s-two"><div><h4>' + (S.done ? t('Your first week is ready', 'Tu primera semana está lista') : t('Review the week', 'Revisa la semana')) + '</h4><p class="s-p">' + t('Approve, edit or pause each piece. Nothing is published without your OK.', 'Aprueba, edita o pausa cada pieza. Nada se publica sin tu OK.') + '</p><div class="s-week">' +
          DAYS().map(function (dn, d) {
            var it = S.items.filter(function (x) { return x.d === d + 1; })[0];
            if (!it) return '<div class="s-day"><small>' + dn + '</small><em>·</em></div>';
            var st = { ok: [t('Approved', 'Aprobado'), 'g'], draft: [t('Draft', 'Borrador'), 'a'], paused: [t('Paused', 'En pausa'), 'm'] }[it.s];
            return '<div class="s-day has"><small>' + dn + '</small><img class="s-dt" src="' + ph(S.ind, d) + '" alt=""><b>' + KIND[it.k] + '</b><span class="s-st ' + st[1] + '">' + st[0] + '</span><div class="s-act"><button type="button" data-it="' + it.d + '" data-a="ok">' + t('Approve', 'Aprobar') + '</button><button type="button" data-it="' + it.d + '" data-a="edit">' + t('Edit', 'Editar') + '</button><button type="button" data-it="' + it.d + '" data-a="paused">' + t('Pause', 'Pausar') + '</button></div></div>';
          }).join('') + '</div>' +
          (S.done ? '<div class="s-win"><b>🎉 ' + t('First video and campaign created', 'Primer video y campaña creados') + '</b><p>' + t('This was a sample. In the real Studio the video and posts come from your own brand profile, and they publish to Instagram and Facebook only after you approve them.', 'Esto fue un ejemplo. En el Studio real el video y las publicaciones salen de tu propio perfil de marca y se publican en Instagram y Facebook solo cuando tú los apruebas.') + '</p><div class="s-wa"><a class="btn btn-primary btn-sm" href="https://app.alethyadvert.com/studio" target="_blank" rel="noopener">' + t('Make yours for real in ALETHY Studio', 'Crea el tuyo de verdad en ALETHY Studio') + '</a><a class="btn btn-ghost btn-sm" href="#book">' + t('Book a free diagnostic', 'Agenda un diagnóstico gratis') + '</a></div></div>' : '') +
          '</div><div class="s-vwrap">' + video(true) + '<p class="s-sm">' + esc(camp().n) + '</p></div></div>';
      }
      return h;
    }

    function foot() {
      var back = S.step > 1 ? '<button type="button" class="s-b" data-nav="-1">‹ ' + t('Back', 'Atrás') + '</button>' : '<span></span>';
      var label = S.step === 1 ? t('Next: pick a campaign', 'Siguiente: elegir campaña') : S.step === 2 ? t('Create my first video', 'Crear mi primer video') : S.step === 3 ? t('Next: approve & schedule', 'Siguiente: aprobar y programar') : (S.done ? t('Start over', 'Empezar de nuevo') : t('Approve the week', 'Aprobar la semana'));
      return '<div class="s-foot">' + back + '<button type="button" class="s-next" data-nav="1">' + esc(label) + ' ' + (S.step < 4 || !S.done ? '→' : '↺') + '</button></div>';
    }

    function render() {
      var active = document.activeElement, id = active && active.id, pos = active && active.selectionStart;
      host.innerHTML = '<div class="s-win-w"><ol class="s-steps">' + STEPS.map(function (s, i) { return '<li class="' + (i + 1 < S.step ? 'ok' : (i + 1 === S.step ? 'on' : '')) + '"><i>' + (i + 1 < S.step ? '✓' : (i + 1)) + '</i><span>' + s + '</span></li>'; }).join('') + '</ol><div class="s-body">' + body() + '</div>' + foot() + '<p class="s-note">' + t('Sample demo: brands, ideas and the video are illustrative. Nothing is generated or published here.', 'Demo de ejemplo: las marcas, ideas y el video son ilustrativos. Aquí no se genera ni se publica nada.') + '</p></div>';
      if (id) { var el = host.querySelector('#' + id); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) { } } }
      schedule();
    }
    function schedule() {
      clearInterval(timer);
      if ((S.step === 3 || S.step === 4) && S.play) timer = setInterval(function () { S.scene = (S.scene + 1) % 4; var v = host.querySelectorAll('.s-vid'); if (!v.length) return; v.forEach(function (n) { var tmp = document.createElement('div'); tmp.innerHTML = video(n.classList.contains('sm')); n.replaceWith(tmp.firstChild); }); }, 2200);
    }
    function reset() { S.step = 1; S.name = ''; S.col = ''; S.tone = 'warm'; S.camp = 0; S.caps = null; S.cta = ''; S.scene = 0; S.play = true; S.items = [{ d: 1, k: 'reel', s: 'ok' }, { d: 3, k: 'carousel', s: 'draft' }, { d: 5, k: 'post', s: 'draft' }]; S.done = false; }

    host.addEventListener('input', function (e) {
      var el = e.target;
      if (el.hasAttribute('data-name')) { S.name = el.value; var bc = host.querySelector('.s-brandcard'); if (bc) { render(); } }
      else if (el.hasAttribute('data-cap')) { S.caps = (S.caps || camp().c).slice(); S.caps[+el.dataset.cap] = el.value; S.scene = +el.dataset.cap; var v = host.querySelector('.s-vid'); if (v) { var tmp = document.createElement('div'); tmp.innerHTML = video(false); v.replaceWith(tmp.firstChild); } }
      else if (el.hasAttribute('data-cta')) { S.cta = el.value; S.scene = 3; var v2 = host.querySelector('.s-vid'); if (v2) { var tmp2 = document.createElement('div'); tmp2.innerHTML = video(false); v2.replaceWith(tmp2.firstChild); } }
    });
    host.addEventListener('click', function (e) {
      var el;
      if ((el = e.target.closest('[data-ind]'))) { S.ind = el.dataset.ind; S.col = ''; S.camp = 0; S.caps = null; S.cta = ''; render(); return; }
      if ((el = e.target.closest('[data-col]'))) { S.col = el.dataset.col; render(); return; }
      if ((el = e.target.closest('[data-tone]'))) { S.tone = el.dataset.tone; render(); return; }
      if ((el = e.target.closest('[data-camp]'))) { S.camp = +el.dataset.camp; S.caps = null; S.cta = ''; render(); return; }
      if (e.target.closest('[data-play]')) { S.play = !S.play; render(); return; }
      if ((el = e.target.closest('[data-it]'))) {
        var d = +el.dataset.it, a = el.dataset.a;
        S.items.forEach(function (x) { if (x.d === d) { if (a === 'edit') { S.step = 3; S.scene = 0; } else x.s = (a === 'ok' ? 'ok' : (x.s === a ? 'draft' : a)); /* Aprobar nunca deshace la aprobación; Pausar sí alterna (pausa ↔ borrador) */ } });
        render(); return;
      }
      if ((el = e.target.closest('[data-nav]'))) {
        var n = +el.dataset.nav;
        if (n === 1 && S.step === 4) { if (S.done) { reset(); render(); return; } S.items.forEach(function (x) { if (x.s === 'draft') x.s = 'ok'; }); S.done = true; render(); return; }
        S.step = Math.max(1, Math.min(4, S.step + n)); S.scene = 0; S.done = false; render();
      }
    });
    render();
  }
  document.querySelectorAll('[data-widget="studio"]').forEach(mount);
})();
