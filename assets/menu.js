// Menú del estudio. Las demos conservan su propia navegación.
(() => {
  'use strict';
  const trigger = document.getElementById('openMenu');
  const bar = trigger.closest('header.top');
  if (bar) {
    const updateBar = () => bar.classList.toggle('if-scrolled', window.scrollY > 12);
    window.addEventListener('scroll', updateBar, {passive:true});
    window.addEventListener('pageshow', updateBar);
    updateBar();
  }
  const root = new URL('../', document.currentScript.src);
  const url = path => new URL(path, root).href;
  const home = document.getElementById('inicio') ? '' : url('index.html');
  const destinations = [
    ['Inicio', home + '#inicio'],
    ['Servicios', home + '#estudio'],
    ['Proyectos', url('recorrido/index.html#proyectos')],
    ['Estudio 3D', url('3d/index.html#nike')],
    ['Contacto', home + '#contacto']
  ];

  const menu = document.createElement('dialog');
  menu.id = 'menu';
  menu.setAttribute('aria-label','Menú de navegación');
  menu.innerHTML = `
    <div class="if-menu-top" tabindex="-1" autofocus>
      <a class="if-menu-logo" aria-label="IFSOFTWARE, inicio">
        <svg viewBox="0 0 56 42" aria-hidden="true"><path d="M12 3h10L12 39H2ZM27 3h29l-2.6 9H34.4l-1.6 5.8h15l-2.4 8.6h-15L27 39H17Z"/></svg>
        IFSOFTWARE
      </a>
      <button type="button" data-close aria-label="Cerrar menú">
        <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 4 24 24M4 24 24 4"/></svg>
      </button>
    </div>
    <nav aria-label="Secciones"></nav>`;
  menu.querySelector('.if-menu-logo').href = destinations[0][1];
  const nav = menu.querySelector('nav');
  destinations.forEach(([label,href],index) => {
    const link = document.createElement('a');
    link.href = href;
    link.style.setProperty('--i',index);
    link.innerHTML = `
      <span aria-hidden="true" class="if-menu-number">0${index+1}</span>
      <span class="if-menu-label">${label}</span>
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 27 27 5M5 5h22v22"/></svg>`;
    nav.append(link);
  });
  document.body.append(menu);
  trigger.setAttribute('aria-expanded','false');
  trigger.addEventListener('click', () => {
    menu.showModal();
    menu.scrollTop = 0;
    trigger.setAttribute('aria-expanded','true');
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a,[data-close]')) menu.close();
  });
  menu.addEventListener('close', () => trigger.setAttribute('aria-expanded','false'));
  // Volver con el historial no debe restaurar el menú sobre el contenido.
  window.addEventListener('pagehide', () => { if (menu.open) menu.close(); });
})();
