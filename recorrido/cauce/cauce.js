(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const n2 = n => String(n).padStart(2, '0');
  const rooms = [
    {name:'Suite Lago', photo:'lago', max:2, rate:185000, desc:'Terraza al lago y cama king. 42 m².'},
    {name:'Suite Bosque', photo:5, max:2, rate:210000, desc:'Bañera junto al ventanal y cama king. 48 m².'},
    {name:'Cabaña Lenga', photo:6, max:4, rate:269000, desc:'Dos dormitorios, hogar a leña y cocina. 76 m².'}
  ];

  function open(id) {
    const current = $('dialog[open]');
    if (current) current.close();
    const dialog = $(id);
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  for (const dialog of $$('dialog')) {
    dialog.querySelectorAll('.close,a').forEach(el => el.onclick = () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) dialog.close();
    });
  }
  $('#toggle').onclick = () => open('#menu');

  let index = 0, touch = null;
  const slides = $$('#slides img');
  const choices = $$('.choices button');
  const notes = [
    'Luz de mañana, una terraza privada y el lago a los pies de la cama.',
    'Una bañera entre las copas de los árboles y una cama para dos.',
    'Dos cuartos, una cocina propia y un hogar a leña para las noches en familia.'
  ];
  const mobile = matchMedia('(max-width:760px)');
  const relocate = () => $(mobile.matches ? '.rooms' : '.roomcopy').append($('#rooms-link'));
  relocate();
  mobile.addEventListener('change',relocate);
  function appear(element) {
    if (!reduced.matches && element.animate) element.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:680,easing:'cubic-bezier(.2,.85,.17,1)'});
  }
  choices.forEach((button,i) => button.onclick = () => change(i-index));
  function change(step) {
    if (!step) return;
    const previous = slides[index];
    index = (index + step + rooms.length) % rooms.length;
    slides.forEach((img, i) => img.setAttribute('aria-hidden', i !== index));
    slides.forEach((img, i) => { img.style.zIndex = i === index ? 1 : 0; });
    if (!reduced.matches && slides[index].animate) {
      slides.forEach(img=>img.getAnimations().forEach(effect=>effect.cancel()));
      previous.animate([{opacity:1},{opacity:1}],{duration:880});
      const crop = step > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
      slides[index].animate([{clipPath:crop,opacity:1,transform:'scale(1.09)'},{clipPath:'inset(0)',opacity:1,transform:'scale(1)'}],{duration:880,easing:'cubic-bezier(.17,.8,.27,1)'});
    }
    $('#slide-name').textContent = rooms[index].name;
    $('#slide-count').textContent = n2(index + 1) + ' — ' + n2(rooms.length);
    choices.forEach((button,i) => button.setAttribute('aria-pressed',i===index));
    $('#room-note').textContent = notes[index];
    $('#room-tag').textContent = ['42 m²','48 m²','76 m²'][index];
    $('#capacity').textContent = rooms[index].max+' huéspedes';
    ['#room-note','#slide-name','.spec'].forEach(sel=>appear($(sel)));
  }
  $('#prev').onclick = () => change(-1);
  $('#next').onclick = () => change(1);
  $('.gallery').onkeydown = e => {
    if (['ArrowRight','ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      change(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  const strip = $('#slides');
  strip.ondragstart = () => false;
  strip.onpointerdown = e => {
    if (!e.isPrimary) return;
    touch = e.clientX;
    strip.setPointerCapture(e.pointerId);
  };
  strip.onpointerup = e => {
    if (touch !== null && Math.abs(e.clientX - touch) > 45) change(e.clientX < touch ? 1 : -1);
    touch = null;
  };
  strip.onpointercancel = () => { touch = null; };
  const clock = new Intl.DateTimeFormat('es-AR',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'America/Argentina/Buenos_Aires'});
  const tick = () => { $('#local-time').textContent = clock.format(new Date())+' h'; };
  tick();
  setInterval(tick,30000);
  const chapters = [
    ['Remar en<br><em>la bahía</em>', $('#moment-desc').textContent],
    ['Caminar entre<br><em>las lengas</em>', 'Un sendero bajo las ramas lleva al mirador de la bahía. Una hora de caminata con un guía del lodge.'],
    ['Bajar el<br><em>ritmo</em>', 'El calor seco del sauna, el agua de la pileta y una infusión frente al bosque para cerrar la tarde.']
  ];
  let current = 0;
  const times = $$('.hours button');
  const views = $$('.lake>img');
  times.forEach((btn,i) => btn.onclick = () => {
    if (current===i) return;
    current=i;
    times.forEach((el,k) => el.setAttribute('aria-pressed',i===k));
    views.forEach((el,k) => el.setAttribute('aria-hidden',i!==k));
    $('#moment').innerHTML=chapters[i][0];
    $('#moment-desc').textContent=chapters[i][1];
    appear($('#moment'));appear($('#moment-desc'));
  });
  $('#activities').onclick = () => {
    experiences.forEach((el,i)=>{ el.open=i===current; });
    open('#plan');
  };
  for (let i=0;i<42;i++) {
    const wave=document.createElementNS('http://www.w3.org/2000/svg','path');
    wave.setAttribute('d','M0 300 C130 '+(288-i*.8)+' 210 '+(280-i*6)+' 330 '+(256-i*4)+' S490 '+(272+i*2)+' 670 '+(252-i*3.4)+' S800 '+(253-i*6)+' 900 '+(224-i*4.6));
    $('#water').append(wave);
  }
  const experiences = $$('#plan details');
  experiences.forEach(active => active.ontoggle = () => {
    if (!active.open) return;
    for (const item of experiences) if (item !== active) item.open = false;
    const img = $('#plan .wide');
    img.src = active.dataset.photo + '.webp';
    if (!reduced.matches) img.animate([{opacity:.4},{opacity:1}], {duration:640,easing:'ease-out'});
  });
  function roomCard(room) {
    const item = document.createElement('article');
    item.className = 'accommodation';
    item.innerHTML = '<img src="' + room.photo + '.webp" alt=""><div><h3>' + room.name +
      '</h3><p>' + room.desc + '</p><p>Hasta ' + room.max + ' huéspedes</p></div>';
    return item;
  }
  $('#rooms-link').onclick = () => {
    const ordered = [...rooms.slice(index), ...rooms.slice(0,index)];
    $('#catalog').replaceChildren(...ordered.map(room => {
      const card = roomCard(room);
      const rate = document.createElement('p');
      rate.textContent = money.format(room.rate)+' por noche';
      card.lastElementChild.append(rate);
      return card;
    }));
    open('#suites');
  };

  // All availability, capacity and totals below belong to the local demo.
  const arrival = $('#arrival'), departure = $('#departure'), guests = $('#guests'), seats = $('#hero-guests');
  const day = 86400000;
  const money = new Intl.NumberFormat('es-AR', {style:'currency',currency:'ARS',maximumFractionDigits:0});
  const dayLabel = new Intl.DateTimeFormat('es-AR', {day:'numeric',month:'short',timeZone:'UTC'});
  function dateString(d) {
    return d.getFullYear() + '-' + n2(d.getMonth() + 1) + '-' + n2(d.getDate());
  }
  function plusDays(n) {
    return new Date(arrival.valueAsNumber + n*day).toISOString().slice(0,10);
  }
  function displayDates() {
    for (const input of [arrival,departure]) {
      const btn = $('[data-field="' + input.id + '"]');
      const label = input === arrival ? 'Llegada' : 'Salida';
      const formatted = input.value ? dayLabel.format(input.valueAsNumber) : '';
      btn.querySelector('span').textContent = formatted || label;
      btn.setAttribute('aria-label',label + (formatted ? ', ' + formatted : ''));
    }
  }
  function limits() {
    arrival.min = dateString(new Date());
    if (arrival.value && arrival.validity.valid) {
      departure.min = plusDays(1);
      if (departure.value && departure.value < departure.min) departure.value = '';
    } else departure.min = arrival.min;
    displayDates();
  }
  function stage(which,title,focus) {
    for (const el of ['availability','stays','confirm','receipt']) $('#'+el).hidden = which !== el;
    $('#book-title').textContent = title;
    $('#booking').scrollTop = 0;
    if (focus) $(focus).focus({preventScroll:true});
  }
  function begin(field) {
    limits();
    stage('availability','Tu estadía');
    // Anchor the native picker to its final screen position.
    $('#booking').classList.toggle('picker',Boolean(field));
    open('#booking');
    if (field) {
      const input = $('#'+field);
      input.focus({preventScroll:true});
      // Native date controls also work in a locally opened copy.
      if (input.showPicker) {
        try { input.showPicker(); } catch { /* A tap on the input still works. */ }
      }
    }
  }
  function dates() {
    return [arrival,departure].map(el => dayLabel.format(el.valueAsNumber)).join(' — ');
  }
  function choose(room,nights,total) {
    const cost = nights === 1 ? '1 noche' : nights + ' noches';
    $('#summary').innerHTML = '<img alt="" class="wide" src="' + room.photo + '.webp"><h3>' + room.name +
      '</h3><p>' + dates() + ' · ' + guests.selectedOptions[0].textContent + '</p><p>' +
      cost + ' con desayuno y acceso al spa</p><strong>Total en pesos argentinos &nbsp; ' + total + '</strong>';
    $('#result').textContent = room.name + ' · ' + dates() + ' · ' + total;
    stage('confirm','Revisá tu estadía','#reserve');
  }
  function available() {
    if (!$('#availability').reportValidity()) return;
    const nights = (departure.valueAsNumber - arrival.valueAsNumber)/day;
    const count = Number(guests.value);
    const options = rooms.filter(room => room.max >= count);
    $('#travel').textContent = dates() + ' · ' + guests.selectedOptions[0].textContent;
    $('#found').textContent = (options.length === 1 ? 'Una opción' : options.length + ' opciones') +
      ' para ' + nights + (nights === 1 ? ' noche' : ' noches');
    $('#list').replaceChildren(...options.map(room => {
      const item = roomCard(room);
      const total = money.format(room.rate*nights);
      const price = document.createElement('p');
      price.innerHTML = '<strong>' + total + '</strong> en total';
      const button = document.createElement('button');
      button.className = 'cta';
      button.setAttribute('aria-label','Elegir ' + room.name);
      button.textContent = 'Elegir ↗';
      button.onclick = () => choose(room,nights,total);
      item.lastElementChild.append(price,button);
      return item;
    }));
    stage('stays','Alojamiento','#change');
  }
  seats.onchange = () => guests.value = seats.value;
  guests.onchange = () => seats.value = guests.value;
  $$('[data-reserve]').forEach(el => el.onclick = () => {
    begin();
    if (el.closest('.search') && arrival.value && departure.value) available();
  });
  $$('[data-field]').forEach(el => el.onclick = () => begin(el.dataset.field));
  arrival.oninput = limits;
  departure.oninput = displayDates;
  $('#availability').onsubmit = e => { e.preventDefault(); available(); };
  $('#change').onclick = () => stage('availability','Tu estadía','#arrival');
  $('#reserve').onclick = () => stage('receipt','Prueba confirmada','#receipt button');
  $('#back').onclick = () => stage('stays','Alojamiento','#change');

  // Move the photographs only while visible. UI and booking controls remain fixed.
  if ('IntersectionObserver' in window && !reduced.matches) {
    const visible = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.classList.remove('waiting');
        visible.unobserve(e.target);
      }
    }, {rootMargin:'0px 0px -4%'});
    for (const el of $$('.rise')) {
      if (el.getBoundingClientRect().top > innerHeight*.96) el.classList.add('waiting');
      visible.observe(el);
    }
    const hero = $('.hero'), photo = $('.backdrop'), lake = $('.lake');
    let raf = 0;
    function motion() {
      raf = 0;
      const h = hero.getBoundingClientRect(), l = lake.getBoundingClientRect();
      if (h.bottom > 0) photo.style.transform = reduced.matches ? '' : 'translateY(' + Math.max(0,-h.top*.17) + 'px)';
      if (l.top < innerHeight && l.bottom > 0) {
        const progress = (innerHeight-l.top)/(innerHeight+l.height);
        views.forEach(img=>{img.style.transform = reduced.matches ? '' : 'translateY(' + (progress-.5)*10 + '%)'});
      }
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(motion); };
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',schedule);
    reduced.addEventListener('change',schedule);
    motion();
  }
})();
