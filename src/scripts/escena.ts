/**
 * Escena de la portada: "un pedido de punta a punta".
 *
 * El dibujo es un plano fijo de 1000 x 800 (.mundo). El scroll dice en qué paso estamos y una cámara lo encuadra:
 *   1. leer()    pasa del scroll al paso y a lo que hay que mirar.
 *   2. cuadro()  acerca la cámara a ese encuadre, cuadro por cuadro, hasta que se queda quieta.
 *   3. poner()   marca el paso (clases p1 a p5 y data-paso); el CSS hace las animaciones de cada paso.
 * Con prefers-reduced-motion la cámara salta directo, sin viaje ni inclinación.
 */

/** Zona del plano que se encuadra: x, y, ancho, alto. */
type Zona = readonly [number, number, number, number];
/** Inclinación en grados: arriba y abajo, izquierda y derecha. */
type Giro = readonly [number, number];
type Camara = { x: number; y: number; escala: number; cx: number; cy: number; rx: number; ry: number };

const PASOS = 6;
/** El último paso se queda un rato antes de soltar la escena. */
const ESTIRA = 1.08;
/** Parte de cada tramo en que la cámara está quieta; en el resto viaja al paso que sigue. */
const QUIETA = 0.45;

const ZONAS: Record<'ancho' | 'angosto', readonly Zona[]> = {
  ancho: [[0, 30, 1000, 770], [722, 80, 290, 545], [6, 48, 726, 462], [16, 486, 720, 314], [380, 62, 620, 560], [0, 30, 1000, 770]],
  angosto: [[0, 30, 1000, 770], [732, 86, 268, 528], [96, 104, 330, 300], [40, 526, 700, 274], [732, 86, 268, 528], [0, 30, 1000, 770]],
};
const GIROS: readonly Giro[] = [[9, -19], [2, 9], [5, -8], [9, 9], [2, -11], [7, -13]];

const mezclar = (a: number, b: number, t: number) => a + (b - a) * t;
const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const suave = (t: number) => t * t * (3 - 2 * t);

export function iniciarEscena(escena: HTMLElement) {
  const fija = escena.querySelector<HTMLElement>('.escena__fija')!;
  const taller = escena.querySelector<HTMLElement>('.taller')!;
  const mundo = escena.querySelector<HTMLElement>('.mundo')!;
  const relatos = [...escena.querySelectorAll<HTMLElement>('.relato__paso')];
  const series = [...escena.querySelectorAll<HTMLElement>('[data-serie]')].map(crearSerie);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  escena.classList.add('vivo');

  let paso = -1;
  let camara: Camara | null = null;
  let meta: Camara;
  let andando = false;
  let antes = 0;
  const puntero = { x: 0, y: 0 };

  /** Lugar libre para el dibujo: a la derecha del texto en compu, arriba del texto en celular. */
  function hueco(n: number) {
    const ancho = fija.clientWidth;
    const alto = fija.clientHeight;
    const texto = relatos[n];
    if (ancho >= 960) {
      const x = texto.offsetLeft + texto.offsetWidth + 24;
      return { x, y: 12, ancho: ancho - x - 24, alto: alto - 24 };
    }
    return { x: 0, y: 4, ancho, alto: texto.offsetTop - 12 };
  }

  function leer() {
    const recorrido = escena.offsetHeight - innerHeight;
    const avance = limitar(-escena.getBoundingClientRect().top / recorrido, 0, 1);
    const p = Math.min(PASOS - 1, avance * (PASOS - 1) * ESTIRA);
    const i = Math.min(PASOS - 2, Math.floor(p));
    const t = suave(limitar((p - i - QUIETA) / (1 - QUIETA), 0, 1));

    poner(Math.min(PASOS - 1, Math.floor(p + 0.12)));

    const angosto = fija.clientWidth < 560;
    const zonas = ZONAS[angosto ? 'angosto' : 'ancho'];
    const [x, y, w, h] = zonas[i].map((v, k) => mezclar(v, zonas[i + 1][k], t));
    const [rx, ry] = GIROS[i].map((v, k) => mezclar(v, GIROS[i + 1][k], t) * (quieto ? 0 : angosto ? 0.6 : 1));
    const libre = hueco(paso);
    meta = {
      x: x + w / 2,
      y: y + h / 2,
      escala: Math.min(libre.ancho / w, libre.alto / h) * 0.92,
      cx: libre.x + libre.ancho / 2,
      cy: libre.y + libre.alto / 2,
      rx: rx - puntero.y * 3,
      ry: ry + puntero.x * 5,
    };
    taller.style.setProperty('--corte', `${Math.round(relatos[paso].offsetTop)}px`);
  }

  function poner(n: number) {
    if (n === paso) return;
    for (let i = 1; i < PASOS; i++) escena.classList.toggle(`p${i}`, n >= i);
    escena.dataset.paso = String(n);
    relatos.forEach((r, i) => r.classList.toggle('on', i === n));
    series.forEach((s) => s.ir(n, quieto));
    paso = n;
  }

  function cuadro(ahora: number) {
    const dt = Math.min(64, ahora - antes || 16);
    antes = ahora;
    // Misma velocidad a 60 o a 120 cuadros por segundo.
    const k = quieto || !camara ? 1 : 1 - Math.pow(0.0015, dt / 1000);
    const c = (camara ??= { ...meta });
    let falta = 0;
    for (const eje of Object.keys(c) as (keyof Camara)[]) {
      falta += Math.abs(meta[eje] - c[eje]) * (eje === 'escala' ? 400 : 1);
      c[eje] = mezclar(c[eje], meta[eje], k);
    }
    mundo.style.transform =
      `translate(${c.cx.toFixed(2)}px, ${c.cy.toFixed(2)}px) perspective(1700px) ` +
      `rotateX(${c.rx.toFixed(3)}deg) rotateY(${c.ry.toFixed(3)}deg) scale3d(${Array(3).fill(c.escala.toFixed(4))}) ` +
      `translate(${(-c.x).toFixed(2)}px, ${(-c.y).toFixed(2)}px)`;
    andando = falta > 0.08;
    // Con will-change el navegador no vuelve a dibujar las letras a la escala nueva: se saca al frenar.
    mundo.style.willChange = andando ? 'transform' : 'auto';
    if (andando) requestAnimationFrame(cuadro);
  }

  function mover() {
    leer();
    if (andando) return;
    andando = true;
    antes = performance.now();
    requestAnimationFrame(cuadro);
  }

  new ResizeObserver(mover).observe(fija);
  addEventListener('scroll', mover, { passive: true });
  if (!quieto && matchMedia('(hover: hover)').matches) {
    fija.addEventListener('pointermove', (e) => {
      puntero.x = e.clientX / innerWidth - 0.5;
      puntero.y = e.clientY / innerHeight - 0.5;
      mover();
    });
  }
  mover();

  escena.querySelectorAll<HTMLButtonElement>('[data-ir]').forEach((boton) => boton.addEventListener('click', () => {
    const recorrido = escena.offsetHeight - innerHeight;
    const n = Number(boton.dataset.ir);
    scrollTo({ top: escena.offsetTop + recorrido * ((n + 0.05) / ((PASOS - 1) * ESTIRA)), behavior: quieto ? 'auto' : 'smooth' });
  }));
}

/**
 * Un dato que cambia con los pedidos. data-serie trae sus tres valores: antes, con el primer pedido y con el segundo.
 * Los números suben contando; los textos se reemplazan.
 */
function crearSerie(el: HTMLElement) {
  const valores = JSON.parse(el.dataset.serie!) as (number | string)[];
  const desde = Number(el.dataset.desde);
  const demora = Number(el.dataset.demora ?? 900);
  const escribir = (v: number | string) => {
    el.textContent = typeof v === 'number' ? (el.hasAttribute('data-plata') ? '$ ' : '') + Math.round(v).toLocaleString('es-AR') : v;
  };
  let cual = 0;
  let reloj = 0;
  let turno = 0;

  return {
    ir(paso: number, quieto: boolean) {
      const nuevo = paso >= 4 ? 2 : paso >= desde ? 1 : 0;
      if (nuevo === cual) return;
      const a = valores[cual];
      const b = valores[nuevo];
      const vuelve = nuevo < cual;
      cual = nuevo;
      clearTimeout(reloj);
      const mio = ++turno;
      if (quieto || vuelve) return escribir(b);
      // El segundo pedido recién entra cuando el agente termina de anotarlo.
      reloj = window.setTimeout(() => {
        if (typeof a !== 'number' || typeof b !== 'number' || !el.hasAttribute('data-plata')) {
          escribir(b);
          el.animate([{ translate: '0 60%', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1.2)' });
          return;
        }
        const inicio = performance.now();
        const contar = (ahora: number) => {
          if (mio !== turno) return;
          const k = limitar((ahora - inicio) / 1100, 0, 1);
          escribir(mezclar(a, b, 1 - (1 - k) ** 3));
          if (k < 1) requestAnimationFrame(contar);
        };
        requestAnimationFrame(contar);
      }, nuevo === 2 ? 4100 : demora);
    },
  };
}
