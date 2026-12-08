/* ALETHY · Demo de conversación estilo WhatsApp (agente de IA). Conversaciones de ejemplo con marcas ficticias. */
(function () {
  var ES = (document.documentElement.lang || 'en').slice(0, 2) === 'es';
  function t(en, es) { return ES ? es : en; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var TICKS = '<svg viewBox="0 0 18 11" width="16" height="10" aria-hidden="true"><path d="M1 6l3 3 6-8M7 8l1.2 1.2L15 1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var WAVE = '<span class="c-wave" aria-hidden="true">' + [5, 9, 14, 8, 16, 10, 6, 13, 18, 9, 5, 12, 15, 7, 10, 4, 8, 13, 6, 9].map(function (h) { return '<i style="height:' + h + 'px"></i>'; }).join('') + '</span>';

  /* Cada escenario: negocio ficticio + guion. Tipos: u (cliente), b (agente), voice (nota de voz del cliente), card (tarjeta de producto),
     sum (resumen de pedido), pick (opciones que elige la persona), note (aviso del sistema), h (persona del equipo). */
  var SC = {
    order: {
      tab: t('Order groceries', 'Pedir víveres'), biz: 'La Despensa', av: 'D', col: '#2E9E4F',
      steps: [
        { k: 'voice', s: 6, text: t('Hi, do you have avocados today?', 'Hola, ¿tienen aguacates hoy?') },
        { k: 'b', text: t('Hi! I\'m La Despensa\'s virtual assistant 👋 Yes, there are avocados today. Are they for a salad or to ripen at home?', '¡Hola! Soy el asistente virtual de La Despensa 👋 Sí, hoy hay aguacates. ¿Son para ensalada o para madurar en casa?') },
        { k: 'pick', id: 'use', opts: [t('For a salad', 'Para ensalada'), t('To ripen at home', 'Para madurar en casa')] },
        { k: 'b', text: t('Then these are perfect:', 'Entonces estos son perfectos:') },
        { k: 'card', e: '🥑', n: t('Avocados', 'Aguacates'), d: t('2 units · picked this week', '2 unidades · de esta semana'), p: '$3' },
        { k: 'b', text: t('Want anything else with that?', '¿Algo más con eso?') },
        { k: 'pick', id: 'more', multi: true, opts: [t('Rice 5 lb · $6', 'Arroz 5 lb · $6'), t('Eggs 30 · $8', 'Huevos 30 · $8'), t('That\'s all', 'Eso es todo')] },
        { k: 'sum' },
        { k: 'pick', id: 'ok', opts: [t('Confirm order', 'Confirmar pedido')] },
        { k: 'b', text: t('Done ✅ Order #A-102 received. I\'ll message you when the driver leaves.', 'Listo ✅ Pedido #A-102 recibido. Te aviso cuando salga el repartidor.') }
      ]
    },
    advice: {
      tab: t('Skincare advice', 'Asesoría de piel'), biz: 'Nácar', av: 'N', col: '#C27C88',
      steps: [
        { k: 'u', text: t('I want something for my face, I don\'t know what', 'Quiero algo para mi cara, no sé qué') },
        { k: 'b', text: t('Happy to help 🌸 I\'m Nácar\'s virtual assistant. Before I suggest anything: how does your skin feel by midday?', 'Con gusto 🌸 Soy el asistente virtual de Nácar. Antes de sugerirte algo: ¿cómo se siente tu piel al mediodía?') },
        { k: 'pick', id: 'skin', opts: [t('Tight and dry', 'Tirante y seca'), t('Shiny on the nose', 'Brillo en la nariz'), t('Fine, just dull', 'Bien, pero opaca')] },
        { k: 'b', text: t('Got it. And what would you like to see change first?', 'Entendido. ¿Y qué te gustaría cambiar primero?') },
        { k: 'pick', id: 'goal', opts: [t('More glow', 'Más luminosidad'), t('Sun protection', 'Protección solar')] },
        { k: 'b', text: t('Based on what you told me, I\'d start with these two:', 'Según lo que me contaste, empezaría con estos dos:') },
        /* La recomendación depende de lo que la persona eligió en «goal» (0 = luminosidad, 1 = protección solar). `when` omite el paso si no coincide. */
        { k: 'card', when: { id: 'goal', v: 0 }, e: '🧴', n: t('Vitamin C serum', 'Sérum vitamina C'), d: t('Morning · for glow', 'Mañana · para luminosidad'), p: '$28' },
        { k: 'card', when: { id: 'goal', v: 0 }, e: '☀️', n: 'SPF 50', d: t('Every day · last step', 'Cada día · último paso'), p: '$22' },
        { k: 'card', when: { id: 'goal', v: 1 }, e: '☀️', n: 'SPF 50', d: t('Every morning · your main step', 'Cada mañana · tu paso principal'), p: '$22' },
        { k: 'card', when: { id: 'goal', v: 1 }, e: '🧴', n: t('Vitamin C serum', 'Sérum vitamina C'), d: t('Morning · goes under your SPF', 'Mañana · va debajo de tu protector'), p: '$28' },
        { k: 'b', text: t('Shall I add both to your order, or only one?', '¿Los agrego los dos a tu pedido, o solo uno?') },
        { k: 'pick', id: 'add', when: { id: 'goal', v: 0 }, opts: [t('Both', 'Los dos'), t('Only the serum', 'Solo el sérum')] },
        { k: 'pick', id: 'add', when: { id: 'goal', v: 1 }, opts: [t('Both', 'Los dos'), t('Only the SPF', 'Solo el protector')] },
        { k: 'b', text: t('Added 💕 I\'ll send you the summary to confirm.', 'Agregado 💕 Te envío el resumen para confirmar.') }
      ]
    },
    booking: {
      tab: t('Book an appointment', 'Reservar una cita'), biz: 'Studio Sena', av: 'S', col: '#8C6A4F',
      steps: [
        { k: 'u', text: t('Can I get a manicure this afternoon?', '¿Puedo hacerme una manicura esta tarde?') },
        { k: 'b', text: t('Hi! I\'m Studio Sena\'s virtual assistant 💅 A manicure takes 45 min and costs $25. These times are free today:', '¡Hola! Soy el asistente virtual de Studio Sena 💅 La manicura dura 45 min y cuesta $25. Estos horarios están libres hoy:') },
        { k: 'pick', id: 'slot', opts: ['2:00', '4:30'] },
        { k: 'b', text: t('Perfect. What name should I put the booking under?', 'Perfecto. ¿A nombre de quién la dejo?') },
        { k: 'u', text: t('Camila', 'Camila') },
        { k: 'book' },
        { k: 'b', text: t('You\'re booked, Camila ✅ I\'ll remind you before your time.', 'Quedaste reservada, Camila ✅ Te recordaré antes de tu hora.') }
      ]
    },
    human: {
      tab: t('Hand-off to a person', 'Paso a una persona'), biz: 'La Despensa', av: 'D', col: '#2E9E4F',
      steps: [
        { k: 'u', text: t('My order arrived and one box was broken', 'Mi pedido llegó y una caja venía rota') },
        { k: 'b', text: t('I\'m sorry about that 🙏 This one needs a person on our team, so I\'m passing you to them now with everything you told me. You won\'t have to repeat it.', 'Lamento eso 🙏 Esto lo debe ver una persona del equipo, así que te paso con ella ahora, con todo lo que me contaste. No tendrás que repetirlo.') },
        { k: 'note', text: t('Chat handed to a person · the team sees it live', 'Chat pasado a una persona · el equipo lo ve en vivo') },
        { k: 'h', who: 'Marta', text: t('Hi, I\'m Marta from the team. Thanks for letting us know. Which box was it?', 'Hola, soy Marta del equipo. Gracias por avisar. ¿Qué caja era?') },
        { k: 'pick', id: 'which', opts: [t('The eggs', 'Los huevos'), t('The rice', 'El arroz')] },
        { k: 'h', who: 'Marta', text: t('Thank you. I\'ll arrange the fix and write you back here today.', 'Gracias. Voy a coordinar la solución y te escribo por aquí hoy.') }
      ]
    }
  };

  function nowStr(i) { var base = 9 * 60 + 41 + i; return Math.floor(base / 60) + ':' + ('0' + (base % 60)).slice(-2); }

  function mount(root) {
    var screen = root.querySelector('[data-chat-screen]');
    var tabs = root.querySelector('[data-chat-tabs]');
    if (!screen || !tabs) return;
    var key = root.getAttribute('data-start') || 'order', run = 0, picks = {}, minute = 0;
    Object.keys(SC).forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = SC[k].tab; b.dataset.k = k; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === key ? 'true' : 'false'); tabs.appendChild(b);
    });
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button[data-k]'); if (!b) return; key = b.dataset.k; [].forEach.call(tabs.children, function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); }); play(); });
    root.querySelector('[data-chat-replay]') && root.querySelector('[data-chat-replay]').addEventListener('click', play);

    var sc, feed, bar, idx, token;
    function frame() {
      sc = SC[key];
      screen.style.setProperty('--c-acc', sc.col);
      screen.innerHTML = '<div class="c-head"><span class="c-back">‹</span><span class="c-av" style="background:' + sc.col + '">' + esc(sc.av) + '</span><div class="c-who"><b>' + esc(sc.biz) + '</b><small data-status>' + t('online', 'en línea') + '</small></div><span class="c-ai" title="' + t('Virtual assistant', 'Asistente virtual') + '">AI</span></div>' +
        '<div class="c-feed" data-feed aria-live="polite"></div>' +
        '<div class="c-bar"><span class="c-in">' + t('Type a message', 'Escribe un mensaje') + '</span><span class="c-mic" aria-hidden="true">🎤</span></div>';
      feed = screen.querySelector('[data-feed]');
    }
    function stamp(me) { minute++; return '<span class="c-t">' + nowStr(minute) + (me ? '<em class="c-tk">' + TICKS + '</em>' : '') + '</span>'; }
    function add(html, cls) { var d = document.createElement('div'); d.className = 'c-row ' + cls; d.innerHTML = html; feed.appendChild(d); feed.scrollTop = feed.scrollHeight; return d; }
    function typing() { return add('<div class="c-b c-in-b c-typing"><i></i><i></i><i></i></div>', 'c-l'); }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    function summary() {
      var lines = [['🥑 ' + t('Avocados', 'Aguacates') + ' · 2 ' + t('units', 'unidades'), 3]], tot = 3;
      var more = picks.more || [];
      if (more.indexOf(0) > -1) { lines.push(['🍚 ' + t('Rice', 'Arroz') + ' 5 lb', 6]); tot += 6; }
      if (more.indexOf(1) > -1) { lines.push(['🥚 ' + t('Eggs', 'Huevos') + ' 30', 8]); tot += 8; }
      return '<div class="c-sum"><b>' + t('Order summary', 'Resumen del pedido') + '</b>' + lines.map(function (l) { return '<p><span>' + l[0] + '</span><span>$' + l[1] + '</span></p>'; }).join('') +
        '<p class="c-sum-t"><span>' + t('Total', 'Total') + '</span><span>$' + tot + '</span></p><small>📍 ' + t('Delivery to your saved location', 'Entrega en tu ubicación guardada') + '</small></div>';
    }

    async function play() {
      var my = ++run; picks = {}; minute = 0; frame(); idx = 0;
      for (var i = 0; i < sc.steps.length; i++) {
        if (my !== run) return;
        var s = sc.steps[i];
        if (s.when && picks[s.when.id] !== s.when.v) continue;
        if (s.k === 'u') { await wait(700); if (my !== run) return; add('<div class="c-b c-out-b">' + esc(s.text) + stamp(true) + '</div>', 'c-r'); }
        else if (s.k === 'voice') { await wait(600); if (my !== run) return; add('<div class="c-b c-out-b c-voice"><span class="c-play">▶</span>' + WAVE + '<small>0:0' + s.s + '</small>' + '<div class="c-tr">' + t('Transcribed: ', 'Transcrito: ') + '“' + esc(s.text) + '”</div>' + stamp(true) + '</div>', 'c-r'); }
        else if (s.k === 'b' || s.k === 'h') {
          var ty = typing(); await wait(900 + Math.min(1200, s.text.length * 10)); if (my !== run) return; ty.remove();
          add('<div class="c-b c-in-b">' + (s.k === 'h' ? '<span class="c-person">' + esc(s.who) + ' · ' + t('team', 'equipo') + '</span>' : '') + esc(s.text) + stamp(false) + '</div>', 'c-l');
        }
        else if (s.k === 'card') { await wait(500); if (my !== run) return; add('<div class="c-b c-in-b c-prod"><div class="c-pe">' + s.e + '</div><div><b>' + esc(s.n) + '</b><small>' + esc(s.d) + '</small></div><span class="c-pp">' + esc(s.p) + '</span>' + stamp(false) + '</div>', 'c-l'); }
        else if (s.k === 'sum') { var ty2 = typing(); await wait(900); if (my !== run) return; ty2.remove(); add('<div class="c-b c-in-b">' + summary() + stamp(false) + '</div>', 'c-l'); }
        else if (s.k === 'book') { await wait(700); if (my !== run) return; var sl = (picks.slot != null ? sc.steps[2].opts[picks.slot] : '4:30'); add('<div class="c-b c-in-b"><div class="c-sum"><b>' + t('Your booking', 'Tu reserva') + '</b><p><span>💅 ' + t('Manicure · 45 min', 'Manicura · 45 min') + '</span><span>$25</span></p><p><span>🗓 ' + t('Today', 'Hoy') + '</span><span>' + sl + '</span></p></div>' + stamp(false) + '</div>', 'c-l'); }
        else if (s.k === 'note') { await wait(500); if (my !== run) return; add('<div class="c-note">' + esc(s.text) + '</div>', 'c-c'); var st = screen.querySelector('[data-status]'); if (st) st.textContent = t('Marta · team', 'Marta · equipo'); var ai = screen.querySelector('.c-ai'); if (ai) { ai.textContent = '👤'; ai.title = t('A person', 'Una persona'); } }
        else if (s.k === 'pick') {
          await wait(450); if (my !== run) return;
          var choice = await new Promise(function (resolve) {
            var row = add('<div class="c-opts">' + (s.multi ? '<span class="c-hint">' + t('Tick as many as you like, then tap “That’s all”', 'Marca los que quieras y toca «Eso es todo»') + '</span>' : '') + s.opts.map(function (o, j) { return '<button type="button" data-j="' + j + '"' + (s.multi && j < s.opts.length - 1 ? ' data-chk aria-pressed="false"' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div>', 'c-c');
            row.addEventListener('click', function (e) {
              var b = e.target.closest('button[data-j]'); if (!b) return; var j = +b.dataset.j;
              if (s.multi && j < s.opts.length - 1) { b.setAttribute('aria-pressed', b.classList.toggle('on') ? 'true' : 'false'); return; }
              if (s.multi) {
                var sel = [].map.call(row.querySelectorAll('button.on'), function (x) { return +x.dataset.j; });
                row.remove(); resolve({ multi: sel, label: sel.length ? sel.map(function (x) { return s.opts[x]; }).join(' + ') : s.opts[j] }); return;
              }
              row.remove(); resolve({ single: j, label: s.opts[j] });
            });
          });
          if (my !== run) return;
          picks[s.id] = s.multi ? choice.multi : choice.single;
          add('<div class="c-b c-out-b">' + esc(choice.label) + stamp(true) + '</div>', 'c-r');
        }
      }
      if (my === run) add('<div class="c-end">' + t('Sample conversation. Brands and prices are fictional.', 'Conversación de ejemplo. Marcas y precios ficticios.') + '</div>', 'c-c');
    }
    // arranca cuando entra en pantalla (no antes)
    var started = false;
    function go() { if (started) return; started = true; play(); }
    if ('IntersectionObserver' in window) { new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { go(); ob.disconnect(); } }, { threshold: .35 }).observe(screen); } else go();
  }
  document.querySelectorAll('[data-widget="chat"]').forEach(mount);
})();
