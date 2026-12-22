(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const series = [
    {name:'Casa Umbral',image:'1.webp',year:'2025',city:'Pilar',area:324,type:'Vivienda unifamiliar',material:'Hormigón visto',
      alt:'Casa Umbral, galería de hormigón a la sombra de un olivo',
      text:'Un olivo marcó la posición del acceso. La planta alta avanza más allá del vidrio y protege del sol la galería donde se encuentra la familia. En la fachada queda la huella de cada tabla del encofrado.'},
    {name:'Casa Sur',image:'sur.webp',year:'2025',city:'Mar de las Pampas',area:187,type:'Casa de descanso',material:'Madera y vidrio',
      alt:'Casa Sur, una vivienda baja de madera oscura entre los pastos',
      text:'Una casa larga y baja se apoya sobre el médano. Los ambientes se organizan en una sola línea detrás de un alero profundo. Abrir las puertas convierte el estar en una prolongación de la terraza.'},
    {name:'Patio Norte',image:'patio.webp',year:'2024',city:'Buenos Aires',area:96,type:'Reforma interior',material:'Travertino',
      alt:'Escalera de travertino curvo con entrada de luz cenital',
      text:'En el centro de una casa entre medianeras abrimos una entrada de luz sobre la escalera. El travertino recoge los cambios del día y los lleva hasta la planta baja. Conservamos los muros originales del patio.'},
    {name:'Refugio Limay',image:'limay.webp',year:'2024',city:'Bariloche',area:143,type:'Refugio de montaña',material:'Piedra y madera',
      alt:'Refugio de piedra frente al lago y la cordillera',
      text:'Un muro de piedra recibe el viento de la cordillera. A sus espaldas, el comedor se abre hacia el agua. El techo se extiende sobre una terraza protegida para usarla también en los meses de frío.'}
  ];
  const zero = i => String(i).padStart(2,'0');
  const at = i => (i + series.length) % series.length;
  const anim = (el,frames,duration) => {
    if (el.animate && !reduced.matches) el.animate(frames,{duration,easing:'cubic-bezier(.17,.82,.2,1)'});
  };
  $('footer .word').innerHTML = $('h1 .word').innerHTML;
  $$('.outline svg path').forEach(path => path.setAttribute('pathLength',1));

  // Only the active and the incoming photographic plates are needed.
  let active = 0, serial = 0;
  const cover = $('#cover');
  async function cycle(step) {
    active = at(active + step);
    const id = ++serial;
    const picture = series[active];
    const img = new Image();
    img.src = picture.image;
    img.alt = picture.alt;
    try { await img.decode(); } catch { return; }
    if (serial !== id) return;
    const previous = cover.lastElementChild;
    cover.replaceChildren(previous,img);
    const from = step > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
    anim(img,[{clipPath:from,transform:'scale(1.09)'},{clipPath:'inset(0 0 0 0)',transform:'scale(1)'}],900);
    $('#current').textContent = picture.name;
    $('.photo-info span').textContent = zero(active+1);
    $('.photo-info span:last-child').textContent = picture.city+', '+picture.year;
    $('#counter').textContent = zero(active+1) + '   /   ' + zero(series.length);
    cover.setAttribute('aria-label','Abrir '+picture.name);
    anim($('#current'),[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],520);
  }
  $('.prev').onclick = () => cycle(-1);
  $('.next').onclick = () => cycle(1);
  let touchStart = null, suppressClick = false;
  cover.onpointerdown = e => {
    if (!e.isPrimary) return;
    touchStart = e.clientX;
    suppressClick = false;
    cover.setPointerCapture(e.pointerId);
  };
  cover.onpointercancel = () => { touchStart = null; };
  cover.onpointerup = e => {
    if (touchStart !== null && Math.abs(e.clientX - touchStart) > 45) {
      suppressClick = true;
      cycle(e.clientX < touchStart ? 1 : -1);
    }
    touchStart = null;
  };
  cover.onclick = e => {
    if (!e.detail || !suppressClick) openDetail(active);
    suppressClick = false;
  };
  $('#read-project').onclick = () => openDetail(active);
  const inspect = $('#inspect');
  cover.onpointermove = e => {
    if (e.pointerType !== 'mouse' || reduced.matches) return;
    const r = cover.getBoundingClientRect();
    inspect.style.transform = 'translate3d('+(e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px,0)';
  };
  const zones = $$('.zones button'), pins = $$('.blueprint button');
  const descriptions = [
    $('#zone-text').textContent,
    'El volumen de la planta alta hace de alero. La profundidad de la galería deja entrar la luz baja del invierno y da sombra en verano.',
    'El olivo que encontramos en el terreno organiza el patio. La entrada se abre hacia su copa y la pileta se desplaza hacia el fondo.'
  ];
  function selectZone(i) {
    $('.blueprint').dataset.zone = i;
    $('#zone-text').textContent = descriptions[i];
    anim($('#zone-text'),[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],550);
    [zones,pins].forEach(set=>set.forEach((el,n)=>el.setAttribute('aria-pressed',n===i)));
  }
  [zones,pins].forEach(set=>set.forEach((el,i)=>el.onclick = () => selectZone(i)));
  $('#plan-project').onclick = () => openDetail(0);

  const works = $('#works');
  const galleryMode = $('#gallery-mode'), indexMode = $('#index-mode');
  function display(index) {
    const ordered = index ? [0,1,2,3] : [1,2,3,0];
    works.classList.toggle('index',index);
    indexMode.setAttribute('aria-pressed',index);
    galleryMode.setAttribute('aria-pressed',!index);
    const entries = ordered.map(i => {
      const work = series[i];
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'entry';
      row.dataset.ref = zero(i+1);
      row.setAttribute('aria-label','Ver ' + work.name);
      row.innerHTML = '<span class="thumb"><img loading="lazy" src="'+work.image+'" alt="'+work.alt+'"></span>'+
        '<span class="name">'+work.name+'</span><span class="location">'+work.city+'</span>'+
        '<span class="year">'+work.year+'</span><svg aria-hidden="true"><use href="#up"/></svg>';
      row.onclick = () => openDetail(i);
      return row;
    });
    if (observer) for (const item of works.children) observer.unobserve(item);
    works.replaceChildren(...entries);
    reveal(entries);
  }
  indexMode.onclick = () => { if (!works.classList.contains('index')) display(true); };
  galleryMode.onclick = () => { if (works.classList.contains('index')) display(false); };

  const project = $('#project'), contact = $('#contact'), zoom = $('#enlarge');
  let detail = 0;
  function expand(isLarge) {
    project.classList.toggle('expanded',isLarge);
    zoom.setAttribute('aria-pressed',isLarge);
    zoom.setAttribute('aria-label',isLarge ? 'Reducir foto' : 'Ampliar foto');
    zoom.scrollLeft = isLarge ? (zoom.scrollWidth - zoom.clientWidth)/2 : 0;
    project.scrollTop = 0;
    anim($('#detail-image'),[{opacity:.25},{opacity:1}],520);
  }
  function openDetail(i) {
    detail = at(i);
    const work = series[detail];
    $('#caption').textContent = 'Proyecto   ' + zero(detail+1) + '   /   ' + zero(series.length);
    $('#detail-image').src = work.image;
    $('#detail-image').alt = work.alt;
    $('#project-name').textContent = work.name;
    $('#story').textContent = work.text;
    const meta = [['Ubicación',work.city],['Año',work.year],['Programa',work.type],['Superficie',work.area+' m²'],['Material',work.material]];
    $('dl').innerHTML = meta.map(([k,v]) => '<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
    $('#next-detail strong').textContent = series[at(detail+1)].name;
    if (!project.open) project.showModal();
    expand(false);
    anim($('#facts'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],600);
  }
  $('#next-detail').onclick = () => openDetail(detail+1);
  zoom.onclick = () => expand(!project.classList.contains('expanded'));
  project.oncancel = e => {
    if (project.classList.contains('expanded')) { e.preventDefault(); expand(false); }
  };
  document.addEventListener('keydown',e => {
    if (contact.open || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const step = e.key === 'ArrowRight' ? 1 : -1;
    if (project.open) openDetail(detail+step);
    else if ($('.stage').getBoundingClientRect().bottom > 60) cycle(step);
  });

  for (const dialog of [project,contact]) {
    dialog.querySelector('.close').onclick = () => dialog.close();
    dialog.onclick = e => {
      if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) dialog.close();
    };
  }
  for (const link of $$('.contact')) link.onclick = () => {
    contact.showModal();
    contact.scrollTop = 0;
  };
  $('#contact .mark').onclick = () => { contact.close(); if (project.open) project.close(); };
  const brief = $('#brief'), ready = $('#ready');
  let file;
  brief.mensaje.oninput = () => brief.mensaje.setCustomValidity(brief.mensaje.value.trim() ? '' : 'Contanos brevemente tu idea.');
  brief.onsubmit = e => {
    e.preventDefault();
    const data = new FormData(brief);
    const text = [data.get('tipo'),data.get('nombre').trim(),data.get('email'),'',
      data.get('mensaje').trim()].join('\n');
    $('#ready p').textContent = text;
    if (file) URL.revokeObjectURL(file);
    file = URL.createObjectURL(new Blob(['Traza · Consulta\n\n',text],{type:'text/plain;charset=utf-8'}));
    $('#ready a').href = file;
    brief.hidden = true;
    ready.hidden = false;
    contact.scrollTop = 0;
    $('#ready a').focus();
  };
  $('#edit').onclick = () => { brief.hidden = false; ready.hidden = true; brief.nombre.focus(); };
  contact.onclose = () => {
    if (file) URL.revokeObjectURL(file);
    file = null;
    $('#ready a').removeAttribute('href');
    $('#ready p').textContent = '';
    brief.hidden = false;
    ready.hidden = true;
    brief.reset();
    brief.mensaje.setCustomValidity('');
  };

  // Small reveals only on the way into the viewport; no continuous animation loop.
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const item of entries) if (item.isIntersecting) {
      item.target.classList.remove('pending');
      observer.unobserve(item.target);
    }
  });
  function reveal(elements) {
    if (!observer || reduced.matches) return;
    for (const el of elements) {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add('pending');
        observer.observe(el);
      } else anim(el,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],620);
    }
  }
  display(false);
  reveal($$('.outline,#estudio h2,.intro,.blueprint,.plan-copy h2'));
})();
