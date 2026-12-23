/**
 * El arreglo real, paso a paso. data-e guarda dónde está: 0 antes de verse, 1 a 5, y después de la firma "ok" o "no".
 * Avanza solo hasta la firma la primera vez que se ve; apenas alguien toca algo, manda la persona.
 */
type Etapa = 1 | 2 | 3 | 4 | 5 | 'ok' | 'no';

/** Cuánto se queda en cada paso antes de pasar al que sigue, en milisegundos. */
const ESPERA: Partial<Record<Etapa, number>> = { 1: 3800, 2: 4600, 3: 5200, 4: 4600 };
/** Largo mínimo del trazo, en píxeles, para contarlo como firma y no como un toque sin querer. */
const TRAZO_MINIMO = 120;

const FINAL = {
  ok: 'Publicado. Desde ahí, cada ticket sale una sola vez.',
  no: 'No salió nada. El arreglo vuelve al agente y el local sigue con la versión de antes.',
  otra: 'Es una demostración: tu firma no se guarda.',
};

export function iniciarOperacion(caso: HTMLElement) {
  const pasos = [...caso.querySelectorAll<HTMLElement>('.pasos li')];
  const acta = caso.querySelector<HTMLElement>('.acta')!;
  const lienzo = caso.querySelector<HTMLCanvasElement>('.acta__lienzo')!;
  const final = caso.querySelector<HTMLElement>('.acta__final')!;
  const botones = Object.fromEntries([...caso.querySelectorAll<HTMLButtonElement>('[data-firma]')].map((b) => [b.dataset.firma, b])) as Record<keyof typeof FINAL, HTMLButtonElement>;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let etapa: Etapa = 1;
  let reloj = 0;

  function ir(nueva: Etapa) {
    clearTimeout(reloj);
    etapa = nueva;
    const cerrado = typeof nueva === 'string';
    const visible = cerrado ? 5 : nueva;
    caso.dataset.e = String(nueva);
    caso.classList.toggle('cerrado', cerrado);
    caso.classList.toggle('probado', visible >= 4);
    pasos.forEach((li, i) => {
      const on = i + 1 === visible;
      li.classList.toggle('on', on);
      li.querySelector('button')!.toggleAttribute('aria-current', on);
      if (on) li.querySelector('button')!.setAttribute('aria-current', 'step');
    });
  }
  function seguir() {
    const espera = ESPERA[etapa];
    if (espera) reloj = window.setTimeout(() => { ir(((etapa as number) + 1) as Etapa); seguir(); }, espera);
  }

  // ---------- La firma ----------
  const tinta = lienzo.getContext('2d')!;
  let largo = 0;
  let ultimo: { x: number; y: number } | null = null;

  /** Hoja en blanco. Cambiar el tamaño del lienzo también borra lo dibujado. */
  function limpiar() {
    const escala = devicePixelRatio || 1;
    lienzo.width = lienzo.offsetWidth * escala;
    lienzo.height = lienzo.offsetHeight * escala;
    tinta.scale(escala, escala);
    Object.assign(tinta, { strokeStyle: '#1d3f8f', lineCap: 'round', lineJoin: 'round' });
    largo = 0;
    acta.classList.remove('firmando', 'firma-sola');
    final.textContent = FINAL.otra;
  }
  function firmar(resultado: 'ok' | 'no') {
    ultimo = null;
    ir(resultado);
    final.textContent = FINAL[resultado];
  }

  lienzo.addEventListener('pointerdown', (e) => {
    if (etapa !== 5) return;
    clearTimeout(reloj);
    if (!largo) limpiar();
    lienzo.setPointerCapture(e.pointerId);
    acta.classList.add('firmando');
    ultimo = { x: e.offsetX, y: e.offsetY };
  });
  lienzo.addEventListener('pointermove', (e) => {
    if (!ultimo) return;
    const punto = { x: e.offsetX, y: e.offsetY };
    const tramo = Math.hypot(punto.x - ultimo.x, punto.y - ultimo.y);
    // Más rápido, más finito: como una lapicera.
    tinta.lineWidth = Math.max(1.4, 3.6 - tramo * 0.09);
    tinta.beginPath();
    tinta.moveTo(ultimo.x, ultimo.y);
    tinta.lineTo(punto.x, punto.y);
    tinta.stroke();
    largo += tramo;
    ultimo = punto;
  });
  lienzo.addEventListener('pointerup', () => {
    if (!ultimo) return;
    ultimo = null;
    // Un respiro por si la firma tiene más de un trazo.
    if (largo > TRAZO_MINIMO) reloj = window.setTimeout(() => firmar('ok'), 800);
  });
  lienzo.addEventListener('pointercancel', () => (ultimo = null));

  /** Los botones que se tocaron desaparecen: el foco pasa al que queda. */
  function cerrar(que: 'ok' | 'no') {
    firmar(que);
    botones.otra.focus({ preventScroll: true });
  }
  botones.no.addEventListener('click', () => cerrar('no'));
  botones.ok.addEventListener('click', () => {
    clearTimeout(reloj);
    if (largo) return cerrar('ok');
    acta.classList.add('firmando', 'firma-sola');
    reloj = window.setTimeout(() => cerrar('ok'), quieto ? 0 : 1050);
  });
  botones.otra.addEventListener('click', () => {
    limpiar();
    ir(1);
    pasos[0].querySelector('button')!.focus({ preventScroll: true });
    if (!quieto) seguir();
  });

  pasos.forEach((li, i) => li.querySelector('button')!.addEventListener('click', () => {
    limpiar();
    ir((i + 1) as Etapa);
  }));

  caso.classList.add('vivo');
  if (quieto) return;
  // Espera a que el dibujo se vea para arrancar desde el primer paso.
  caso.dataset.e = '0';
  const vigia = new IntersectionObserver(([entrada]) => {
    if (!entrada.isIntersecting) return;
    vigia.disconnect();
    if (caso.dataset.e !== '0') return;
    ir(1);
    seguir();
  }, { threshold: 0.5 });
  vigia.observe(caso.querySelector('.mesa')!);
}
