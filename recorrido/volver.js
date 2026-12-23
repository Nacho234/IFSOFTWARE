(() => {
  'use strict';

  // Las demos conservan sus propias coreografías. Solo se completan los bloques
  // que quedaban sin entrada y se observan por separado en la columna móvil.
  function revealDetails() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches || target.matches(':focus-within')) continue;
        const photo = target.matches('.ritual-image img,.tasteWide img');
        const compact = target.matches('#stages,.card');
        const start = photo ? {scale:1.065,opacity:.42}
          : {translate:compact ? '0 8px' : '0 16px',opacity:.1};
        target.animate([start, {}], {
          duration:photo ? 1150 : compact ? 510 : 820,
          delay:Math.min(index++, 3) * 55,
          easing:'cubic-bezier(.19,.8,.24,1)', fill:'backwards'
        });
      }
    });
    const targets = [
      '.tasteWide img', '.flavors h2', '.flavor-list', '.stores details',
      '.section-label', '.page-top', '.zones', '#estudio details',
      '.collection .filters', '.page-strip', '.ritual-image img', '.ritual-story', '.faq details',
      '#stages', '#overview > .card', '#orders', '#stock', 'footer > *'
    ];
    document.querySelectorAll(targets.join(',')).forEach(el => observer.observe(el));
  }

  function install() {
    if (document.getElementById('if-volver')) return;
    revealDetails();
    const back = document.querySelector('a[href="../index.html#sistemas"], footer a[href^="../index.html#"], .external a[href="../index.html"]');
    if (!back) return;
    const panel = !!back.closest('.external');
    const shop = back.hash === '#tiendas';
    const target = '../index.html' + (panel ? '' : shop ? '#tiendas' : '#sitios');
    const label = 'Volver a IFSOFTWARE' + (panel ? '' : shop ? ', tiendas' : ', sitios web');
    back.setAttribute('href', target);
    back.setAttribute('aria-label', label);

    const style = document.createElement('style');
    document.head.append(style);
    if (panel) {
      back.id = 'if-volver';
      back.querySelector('span').textContent = '←';
      style.textContent = `
        .external #if-volver {min-height:44px;color:var(--green);font-weight:600}
        .external #if-volver span {order:-1;font-size:18px;line-height:1}
        .external #if-volver:focus-visible {outline:2px solid currentColor}
      `;
      return;
    }

    style.textContent = `
      #if-volver {
        all:initial;box-sizing:border-box;position:fixed;z-index:20;
        left:max(8px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));
        display:flex;align-items:center;justify-content:start;width:46px;height:46px;
        transform:translateY(var(--if-lift,0px));border-radius:30px;
        color:white;cursor:pointer;touch-action:manipulation;
        -webkit-tap-highlight-color:transparent;font:500 13px/1 Arial,sans-serif;
      }
      #if-volver::before {
        content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;
        border:1px solid #ffffff5e;border-radius:inherit;
        background:#101010c4;
        box-shadow:0 2px 12px #0002;
      }
      #if-volver svg {display:block;flex:none;margin-inline:13px;width:20px;height:20px;
        fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
      #if-volver span {opacity:0;transform:translateX(4px);pointer-events:none}
      #if-volver:focus-visible::before {right:-53px;outline:2px solid #fff;outline-offset:2px;box-shadow:0 0 0 6px #101010b3}
      #if-volver:focus-visible span {opacity:1;transform:none}
      @media(hover:hover) and (pointer:fine) {
        #if-volver:hover::before {right:-53px;background:#101010f0}
        #if-volver:hover span {opacity:1;transform:none}
      }
      @media(prefers-reduced-motion:no-preference) {
        #if-volver::before {transition:right .4s cubic-bezier(.2,.82,.16,1),background .25s}
        #if-volver span {transition:opacity .22s,transform .3s}
      }
      #if-volver[data-covered]:not(:focus-visible),
      body:has(dialog[open], #menu[aria-expanded="true"]) #if-volver {
        visibility:hidden;opacity:0;pointer-events:none;
      }
    `;
    const link = document.createElement('a');
    link.id = 'if-volver';
    link.href = target;
    link.setAttribute('aria-label', label);
    link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg><span>Volver</span>';
    document.body.prepend(link);

    // Keep the corner clear of calls to action, including the room search and hero links.
    const footer = back.closest('footer');
    const main = document.querySelector('main');
    const interactive = 'a,button:not(#cover,.item,.entry,[data-pick]),select,input,summary,.search,.date,.down,#track-info,h2,p,.item-copy,.price,.entry .name,[data-pick] span,.ticker';
    let controls, frame = 0, lift = 0;
    function position() {
      frame = 0;
      const edge = link.getBoundingClientRect();
      const bottom = edge.bottom + lift;
      const top = bottom - edge.height;
      let covered = footer.getBoundingClientRect().top < bottom;
      let offset = 0;
      if (!covered) {
        controls ||= main.querySelectorAll(interactive);
        const nearby = [];
        for (const element of controls) {
          const rect = element.getBoundingClientRect();
          if (rect.width && rect.left < edge.left + 46 && rect.right > edge.left &&
              rect.top < bottom + 4 && rect.bottom > top - 220) {
            if (scrollY > 8 && rect.bottom > top - 4) { covered = true; break; }
            nearby.push(rect);
          }
        }
        for (const rect of nearby.sort((a,b) => b.top - a.top)) {
          if (rect.bottom <= top - offset - 4 || rect.top >= bottom - offset + 4) continue;
          if (scrollY > 8 || top - rect.top > 210) { covered = true; break; }
          offset = Math.max(offset, Math.ceil(bottom - rect.top + 8));
        }
      }
      if (!covered && offset !== lift) {
        lift = offset;
        link.style.setProperty('--if-lift', -lift + 'px');
      }
      link.toggleAttribute('data-covered', covered);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(position); }
    new MutationObserver(() => { controls = null; schedule(); }).observe(main, {childList:true,subtree:true});
    addEventListener('scroll', schedule, {passive:true});
    addEventListener('resize', schedule);
    addEventListener('pageshow', schedule);
    main.addEventListener('animationend', schedule);
    main.addEventListener('transitionend', schedule);
    document.fonts.ready.then(schedule);
    position();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once:true});
  else install();
})();
