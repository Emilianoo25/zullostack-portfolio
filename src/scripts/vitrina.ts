/**
 * Vitrina de /trabajos en compu: el teléfono muestra el trabajo que está a la altura de los ojos
 * y recorre su captura según cuánto avanzaste sobre él. En pantallas angostas no hace nada: lo resuelve el CSS.
 */
export function iniciarVitrina(vitrina: HTMLElement) {
  const obras = [...vitrina.querySelectorAll<HTMLElement>('.obra')].filter((o) => o.querySelector('img'));
  const pantalla = vitrina.querySelector<HTMLElement>('.telefono__pantalla')!;
  const ancha = matchMedia('(min-width: 960px)');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let copias: HTMLImageElement[] = [];
  let activa = -1;
  let pedido = 0;

  function pintar() {
    pedido = 0;
    if (!ancha.matches) return;
    const ojos = innerHeight * 0.5;
    const cajas = obras.map((o) => o.getBoundingClientRect());
    const i = Math.max(0, cajas.findLastIndex((c) => c.top <= ojos));
    const avance = Math.min(1, Math.max(0, (ojos - cajas[i].top) / cajas[i].height));
    if (i !== activa) {
      activa = i;
      obras.forEach((o, n) => o.classList.toggle('on', n === i));
      copias.forEach((c, n) => c.classList.toggle('on', n === i));
      // La siguiente se pide antes de que haga falta.
      copias.slice(i, i + 2).forEach((c) => (c.loading = 'eager'));
    }
    const copia = copias[i];
    const sobra = Math.max(0, copia.offsetHeight - pantalla.clientHeight);
    copia.style.setProperty('--y', quieto ? '0px' : `${(-avance * Math.min(sobra, pantalla.clientHeight * 1.6)).toFixed(1)}px`);
  }
  const pedir = () => { pedido ||= requestAnimationFrame(pintar); };

  function armar() {
    if (!ancha.matches || copias.length) return;
    copias = obras.map((o) => {
      const copia = o.querySelector('img')!.cloneNode() as HTMLImageElement;
      copia.alt = '';
      copia.addEventListener('load', pedir);
      return copia;
    });
    pantalla.replaceChildren(...copias);
    vitrina.classList.add('vivo');
    pedir();
  }

  armar();
  ancha.addEventListener('change', armar);
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
}
