/* ALETHY · Commerce systems — interactive demo gallery.
   All brands, products and prices below are fictional samples. */
(function(){
  var ES = (document.documentElement.lang || 'en').slice(0,2) === 'es';
  function t(en, es){ return ES ? es : en; }
  var phone = document.getElementById('demo-screen');
  var tabs = document.getElementById('demo-tabs');
  if(!phone || !tabs) return;

  var CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>';
  var WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';

  var D = {
    electronics:{group:'p', tab:t('Electronics','Electrónica'), name:'VOLTIQ', mark:'V', font:"'Space Grotesk',system-ui,sans-serif", ls:'.04em',
      bg:'#0B0F14', fg:'#E8F0FF', card:'#151C26', img:'#1E2836', b:'#2F80FF', r:8, layout:'grid',
      banner:[t('New week, new tech','Semana de tecnología'), t('Free next-day delivery over $50','Envío gratis al día siguiente desde $50')],
      chips:[t('All','Todo'),t('Audio','Audio'),t('Phones','Celulares'),t('Gaming','Gaming')],
      items:[['🎧',t('Wireless earbuds','Audífonos inalámbricos'),'$49'],['🔌',t('65W fast charger','Cargador rápido 65W'),'$25'],['⌚',t('Smartwatch','Reloj inteligente'),'$89'],['📷',t('4K action camera','Cámara 4K'),'$129']],
      cta:t('Checkout','Pagar')},
    cosmetics:{group:'p', tab:t('Cosmetics','Cosméticos'), name:'Nácar', mark:'N', font:"'Playfair Display',Georgia,serif",
      bg:'#FBF3EF', fg:'#3A2A2A', card:'#FFFFFF', img:'#F3DCD6', b:'#C27C88', r:22, layout:'carousel', round:true,
      banner:[t('Glow, the gentle way','Brilla, suavemente'), t('Find your routine in 3 questions','Tu rutina en 3 preguntas')],
      chips:[t('Skincare','Piel'),t('Lips','Labios'),t('Sun','Sol'),t('Sets','Kits')],
      items:[['🧴',t('Vitamin C serum','Sérum vitamina C'),'$28'],['💄',t('Lip oil','Aceite de labios'),'$14'],['🫙',t('Clay mask','Mascarilla de arcilla'),'$19'],['☀️','SPF 50','$22']],
      cta:t('Ask our beauty advisor','Pregunta a la asesora'), wa:true},
    grocery:{group:'p', tab:t('Grocery','Supermercado'), name:'La Despensa', mark:'D', font:"'Nunito',system-ui,sans-serif",
      bg:'#F6FBF4', fg:'#1E3A1E', card:'#FFFFFF', img:'#E3F2DE', b:'#2E9E4F', r:14, layout:'list',
      banner:[t('Your weekly shop, delivered','Tu compra de la semana, a domicilio'), t('Order on WhatsApp or here','Pide por WhatsApp o aquí')],
      chips:[t('Produce','Frutas'),t('Pantry','Despensa'),t('Dairy','Lácteos'),t('Boxes','Cajas')],
      items:[['🥑',t('Avocados','Aguacates'),'$3',t('2 units','2 unidades')],['🍚',t('Rice','Arroz'),'$6','5 lb'],['🥚',t('Eggs','Huevos'),'$8',t('30 units','30 unidades')],['☕',t('Ground coffee','Café molido'),'$9','1 lb']],
      cta:t('Send order on WhatsApp','Enviar pedido por WhatsApp'), wa:true},
    bakery:{group:'p', tab:t('Bakery','Panadería'), name:'Miga & Co.', mark:'M', font:"'Fraunces',Georgia,serif",
      bg:'#FFF6E9', fg:'#4A2E1A', card:'#FFFFFF', img:'#F8E2C4', b:'#D9822B', r:20, layout:'grid',
      banner:[t('Baked this morning','Horneado esta mañana'), t('Cakes: order 48 h ahead','Bizcochos: pide con 48 h')],
      chips:[t('Bread','Pan'),t('Pastry','Repostería'),t('Cakes','Bizcochos'),t('Pre-order','Encargos')],
      items:[['🥐','Croissant','$3'],['🍞',t('Sourdough loaf','Pan de masa madre'),'$8'],['🎂',t('Birthday cake','Bizcocho de cumpleaños'),'$35'],['🧁',t('Cinnamon roll','Rol de canela'),'$4']],
      cta:t('Reserve for pickup','Reservar para recoger')},
    salon:{group:'s', tab:t('Beauty salon','Salón de belleza'), name:'Studio Sena', mark:'S', font:"'Cormorant Garamond',Georgia,serif", ls:'.02em',
      bg:'#F4F1EC', fg:'#222222', card:'#FFFFFF', img:'#E7DED3', b:'#8C6A4F', r:14, layout:'book',
      banner:[t('Book your moment','Reserva tu momento'), t('Reminders on WhatsApp','Recordatorios por WhatsApp')],
      items:[['✂️',t('Cut & style','Corte y peinado'),'$45','60 min'],['🎨',t('Color','Color'),'$90','120 min'],['💅',t('Manicure','Manicura'),'$25','45 min']],
      slots:['10:00','11:30','2:00','4:30'], cta:t('Confirm booking','Confirmar cita')},
    barber:{group:'s', tab:t('Barbershop','Barbería'), name:'Filo Barber Club', mark:'F', font:"'Bebas Neue',Impact,sans-serif", ls:'.06em',
      bg:'#121212', fg:'#F2F2F2', card:'#1D1D1D', img:'#2A2A2A', b:'#E63946', r:0, layout:'book',
      banner:[t('Sharp. On time.','Nítido. A tiempo.'), t('Pick your barber and hour','Elige barbero y hora')],
      items:[['💈',t('Skin fade','Degradado'),'$20','40 min'],['🧔',t('Beard trim','Barba'),'$12','20 min'],['⚡',t('Cut + beard','Corte + barba'),'$28','60 min']],
      slots:['9:00','10:40','1:20','5:00'], cta:t('Book chair','Reservar silla')},
    restaurant:{group:'s', tab:t('Restaurant','Restaurante'), name:'Brasa 27', mark:'B', font:"'DM Serif Display',Georgia,serif",
      bg:'#1B1410', fg:'#F7EBDD', card:'#271D17', img:'#3A2B21', b:'#E07A3F', r:12, layout:'list',
      banner:[t('Wood-fired, every night','A la brasa, cada noche'), t('Order delivery or reserve a table','Delivery o reserva tu mesa')],
      chips:[t('Grill','Parrilla'),t('Starters','Entradas'),t('Drinks','Bebidas'),t('Desserts','Postres')],
      items:[['🍗',t('Grilled chicken','Pollo a la brasa'),'$14',t('With two sides','Con dos acompañantes')],['🥩','Churrasco','$22','8 oz'],['🥗',t('House salad','Ensalada de la casa'),'$9',t('Vegetarian','Vegetariana')]],
      cta:t('Reserve a table','Reservar mesa')},
    fastfood:{group:'s', tab:t('Fast food','Comida rápida'), name:'Mordida', mark:'M', font:"'Lilita One',system-ui,sans-serif", ls:'.01em',
      bg:'#FFD23F', fg:'#1D1D1D', card:'#FFF3C4', img:'#FFFFFF', b:'#E4002B', r:18, layout:'grid',
      banner:[t('Combo of the day','Combo del día'), t('Ready in 15 min or pick it up','Listo en 15 min o recógelo')],
      chips:[t('Combos','Combos'),t('Burgers','Burgers'),t('Wings','Alitas'),t('Shakes','Batidas')],
      items:[['🍔',t('Classic combo','Combo clásico'),'$9'],['🍗',t('8 crispy wings','8 alitas crujientes'),'$8'],['🍟',t('Large fries','Papas grandes'),'$3'],['🥤',t('Shake','Batida'),'$4']],
      cta:t('Order now','Pedir ahora')},
    delivery:{group:'s', tab:t('Delivery company','Empresa de delivery'), name:'Ruta Express', mark:'R', font:"'Archivo',system-ui,sans-serif", ls:'.01em',
      bg:'#F2F5FA', fg:'#0F1B2D', card:'#FFFFFF', img:'#DCE6F5', b:'#FF6B00', r:12, layout:'track',
      banner:[t('Live tracking','Rastreo en vivo'), t('Packages from $5 in the city','Paquetes desde $5 en la ciudad')],
      cta:t('Send a package','Enviar un paquete')}
  };

  function onColor(hex){
    var c=hex.replace('#',''); var r=parseInt(c.substr(0,2),16),g=parseInt(c.substr(2,2),16),b=parseInt(c.substr(4,2),16);
    return (r*299+g*587+b*114)/1000 > 160 ? '#111111' : '#FFFFFF';
  }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];}); }

  var state = {key:'grocery', name:'', color:'', radius:null};

  function card(it){ return '<div class="d-card"><div class="d-img">'+it[0]+'</div><b>'+esc(it[1])+'</b><div class="d-row"><span class="d-price">'+it[2]+'</span><span class="d-add">+</span></div></div>'; }
  function body(d){
    var h='<div class="d-banner"><b>'+esc(d.banner[0])+'</b><span>'+esc(d.banner[1])+'</span></div>';
    if(d.chips) h+='<div class="d-chips">'+d.chips.map(function(c){return '<span>'+esc(c)+'</span>';}).join('')+'</div>';
    if(d.layout==='grid') h+='<div class="d-grid">'+d.items.map(card).join('')+'</div>';
    if(d.layout==='carousel') h+='<div class="d-carousel">'+d.items.map(card).join('')+'</div>';
    if(d.layout==='list') h+='<div class="d-list">'+d.items.map(function(it){return '<div class="d-li"><div class="d-img">'+it[0]+'</div><div><b>'+esc(it[1])+'</b><small>'+esc(it[3]||'')+'</small><span class="d-price">'+it[2]+'</span></div><div class="d-qty"><em>−</em>1<em>+</em></div></div>';}).join('')+'</div>';
    if(d.layout==='book'){
      h+='<div class="d-list">'+d.items.map(function(it,i){return '<div class="d-li"><div class="d-img">'+it[0]+'</div><div><b>'+esc(it[1])+'</b><small>'+esc(it[3])+'</small></div><span class="d-price">'+it[2]+'</span></div>';}).join('')+'</div>';
      h+='<div class="d-h">'+t('Today','Hoy')+'</div><div class="d-slots">'+d.slots.map(function(s,i){return '<span'+(i===1?' class="on"':'')+'>'+s+'</span>';}).join('')+'</div>';
    }
    if(d.layout==='track'){
      h+='<div class="d-map"><svg viewBox="0 0 280 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40h280M0 105h280M70 0v150M190 0v150" stroke="currentColor" stroke-opacity=".08" stroke-width="10"/><path d="M30 125 C 80 120, 70 60, 130 62 S 210 30, 250 24" fill="none" stroke="var(--d-b)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/><circle cx="30" cy="125" r="6" fill="var(--d-fg)"/><circle cx="130" cy="62" r="9" fill="var(--d-b)"/><circle cx="250" cy="24" r="6" fill="none" stroke="var(--d-fg)" stroke-width="3"/></svg></div>';
      h+='<div class="d-steps"><div class="ok"><i></i>'+t('Picked up','Recogido')+'</div><div class="ok"><i></i>'+t('On the way · 12 min','En camino · 12 min')+'</div><div><i></i>'+t('Delivered','Entregado')+'</div></div>';
      h+='<div class="d-driver"><div class="av">🛵</div><div><b>'+t('Your driver','Tu repartidor')+'</b><br>'+t('Live GPS · message on WhatsApp','GPS en vivo · escríbele por WhatsApp')+'</div></div>';
    }
    h+='<div class="d-cta'+(d.wa?' d-wa':'')+'">'+(d.wa?WA:'')+esc(d.cta)+'</div>';
    return h;
  }

  function render(anim){
    var d=D[state.key], color=state.color||d.b, r=(state.radius===null?d.r:state.radius), name=state.name||d.name;
    var s=phone.style;
    s.setProperty('--d-bg',d.bg); s.setProperty('--d-fg',d.fg); s.setProperty('--d-card',d.card); s.setProperty('--d-img',d.img);
    s.setProperty('--d-b',color); s.setProperty('--d-on',onColor(color)); s.setProperty('--d-r',r+'px');
    s.setProperty('--d-font',d.font); s.setProperty('--d-ls',d.ls||'0');
    phone.className='screen'+(d.round?' round':'');
    phone.innerHTML='<div class="d-top"><div class="d-logo"><i>'+esc((name.trim()[0]||d.mark).toUpperCase())+'</i>'+esc(name)+'</div><div class="d-cart">'+CART+'</div></div>'+
      '<div class="d-body">'+body(d)+'</div><div class="d-foot">'+t('Sample brand · illustrative prices','Marca de ejemplo · precios ilustrativos')+'</div>';
    phone.setAttribute('aria-label',t('Sample ','Ejemplo de ')+d.tab+': '+name);
    if(anim){ void phone.offsetWidth; phone.classList.add('swap'); }
  }

  // tabs
  var groups={p:document.getElementById('tabs-p'), s:document.getElementById('tabs-s')};
  Object.keys(D).forEach(function(k){
    var b=document.createElement('button'); b.type='button'; b.textContent=D[k].tab; b.setAttribute('role','tab'); b.dataset.k=k;
    b.setAttribute('aria-selected', k===state.key?'true':'false'); b.setAttribute('aria-controls','demo-screen');
    (groups[D[k].group]||tabs).appendChild(b);
  });
  tabs.addEventListener('click',function(e){
    var b=e.target.closest('button[data-k]'); if(!b) return;
    state.key=b.dataset.k; state.color=''; state.radius=null; syncControls();
    [].forEach.call(tabs.querySelectorAll('button[data-k]'),function(x){x.setAttribute('aria-selected',x===b?'true':'false');});
    render(true);
  });

  // customizer
  var nameIn=document.getElementById('cz-name'), sw=document.getElementById('cz-colors'), seg=document.getElementById('cz-shape'), reset=document.getElementById('cz-reset');
  ['#2F80FF','#B426EB','#E4002B','#2E9E4F','#D9822B','#C27C88','#0F1B2D','#FFB11A'].forEach(function(c){
    var b=document.createElement('button'); b.type='button'; b.style.background=c; b.dataset.c=c; b.setAttribute('aria-pressed','false'); b.setAttribute('aria-label',t('Brand color ','Color de marca ')+c); sw.appendChild(b);
  });
  function syncControls(){
    [].forEach.call(sw.children,function(b){b.setAttribute('aria-pressed',b.dataset.c===state.color?'true':'false');});
    [].forEach.call(seg.children,function(b){b.setAttribute('aria-pressed',String(state.radius)===b.dataset.r?'true':'false');});
  }
  nameIn.addEventListener('input',function(){ state.name=nameIn.value.slice(0,28); render(false); });
  sw.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; state.color=b.dataset.c; syncControls(); render(false); });
  seg.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; state.radius=+b.dataset.r; syncControls(); render(false); });
  reset.addEventListener('click',function(){ state.name=''; state.color=''; state.radius=null; nameIn.value=''; syncControls(); render(true); });

  render(false);
})();
