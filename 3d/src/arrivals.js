// Cada bloque tiene su propia entrada. En vertical la imagen y el título
// pueden entrar en pantalla con varios segundos de diferencia.
export function setupArrivals(reduced) {
  if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;
  const pending = new Map();
  const playing = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      pending.get(target)?.(target);
      pending.delete(target);
    }
  });

  function once(selector, start) {
    const target = document.querySelector(selector);
    if (!target) return;
    pending.set(target, start);
    observer.observe(target);
  }

  // El último fotograma hereda los estilos actuales, incluso los de hover.
  // No quedan transformaciones ni capas retenidas al terminar.
  function enter(element, from, delay = 0, duration = 950) {
    if (!element) return;
    const animation = element.animate([from, {}], {
      delay, duration, fill: 'backwards', easing: 'cubic-bezier(.2,.68,.21,1)'
    });
    playing.add(animation);
    animation.onfinish = animation.oncancel = () => playing.delete(animation);
  }

  function rise(element, distance, delay = 0) {
    enter(element, {opacity: .2, transform: `translateY(${distance})`}, delay);
  }

  function sequence(root, selector, delay = 0) {
    root.querySelectorAll(selector).forEach((element, i) => {
      enter(element, {opacity: .25}, delay + i * 65, 760);
    });
  }

  function headline(root) {
    rise(root.querySelector('.micro'), '10px');
    rise(root.querySelector('h2'), '.22em', 75);
    enter(root.querySelector('em'), {opacity: .3, translate: '0 .12em'}, 180, 1050);
  }

  // La palabra y la zapatilla ya tienen su propio movimiento de apertura.
  once('#nike', root => {
    rise(root.querySelector('.tag'), '8px', 90);
    rise(root.querySelector('h1'), '.26em', 155);
    sequence(root, '.palette button', 175);
    sequence(root, '.turn, .arrows button', 260);
  });

  once('#audio .ears', art => {
    enter(art, {opacity: .4, transform: 'translate(2%, 2%) scale(.955)'}, 0, 1450);
  });
  once('#audio .audioInfo', root => {
    headline(root);
    sequence(root, '.finishes p, .finishes button', 195);
  });

  once('#coleccion .processIntro', headline);
  once('#coleccion .processArt', art => {
    enter(art, {opacity: .42, transform: 'scale(1.055)'}, 0, 1500);
  });
  once('#coleccion .processControls', root => {
    root.querySelectorAll('.processSteps span').forEach((tile, i) => {
      enter(tile, {opacity: .22, transform: 'translateY(10px) scale(.97)'}, i * 65);
    });
    rise(root.querySelector('.processDetail > div'), '14px', 195);
    enter(root.querySelector('.processNext svg'), {opacity: .25, transform: 'translateX(-24%)'}, 265);
  });

  once('body.lab > footer', root => {
    root.querySelectorAll('a').forEach((link, i) => rise(link, '6px', i * 90));
  });

  reduced.addEventListener('change', () => {
    observer.disconnect();
    pending.clear();
    for (const animation of playing) animation.cancel();
    playing.clear();
  }, {once: true});
}
