/** Las tres pruebas de "Casos técnicos": la cola de impresión, la receta de las listas y el aviso de pago repetido. */
import { pesos } from '../data/demo';

/** Pausa entre un ticket y el siguiente, en milisegundos. */
const PAUSA = 1300;
/** Más tickets que estos no entran en el dibujo. */
const MAXIMO_EN_COLA = 5;

export function iniciarCasos() {
  const caso = (id: string) => document.querySelector<HTMLElement>(`[data-caso="${id}"]`);
  const partes = (raiz: HTMLElement) => ({
    cartel: raiz.querySelector<HTMLElement>('.prueba__cartel')!,
    boton: (hacer: string) => raiz.querySelector<HTMLButtonElement>(`[data-hacer="${hacer}"]`)!,
  });

  const cola = caso('cola');
  if (cola) {
    const { cartel, boton } = partes(cola);
    const fila = cola.querySelector('.cola__fila')!;
    const origenes = ['Web', 'Mostrador', 'Reparto'];
    let numero = 0;
    let impresos = 0;
    let imprimiendo = false;
    const contar = () => {
      const quedan = fila.childElementCount;
      cartel.textContent = quedan ? `Esperando: ${quedan}. Impresos: ${impresos}.` : `Todo impreso: ${impresos} de ${numero}.`;
    };
    const imprimir = () => {
      const primero = fila.firstElementChild;
      imprimiendo = !!primero;
      if (!primero) return;
      setTimeout(() => {
        primero.classList.add('sale');
        setTimeout(() => { primero.remove(); impresos++; contar(); imprimir(); }, 600);
      }, PAUSA - 600);
    };
    boton('pedido').addEventListener('click', () => {
      if (fila.childElementCount >= MAXIMO_EN_COLA) return void (cartel.textContent = 'Van saliendo de a uno. Ninguno se pierde.');
      const ticket = document.createElement('li');
      const nombre = document.createElement('b');
      nombre.textContent = `#${++numero}`;
      ticket.append(nombre, origenes[(numero - 1) % origenes.length]);
      fila.append(ticket);
      contar();
      if (!imprimiendo) imprimir();
    });
  }

  const listas = caso('listas');
  if (listas) {
    const { cartel, boton } = partes(listas);
    const leer = boton('leer');
    leer.addEventListener('click', () => {
      const leidas = listas.classList.toggle('leidas');
      cartel.textContent = leidas ? 'Mismo nombre, IVA y descuento aplicados. Primero, el más barato.' : 'Tres proveedores, el mismo martillo.';
      leer.textContent = leidas ? 'Mostralas como llegaron' : 'Pasalas por la receta';
    });
  }

  const aviso = caso('aviso');
  if (aviso) {
    const { cartel, boton } = partes(aviso);
    const lista = aviso.querySelector('.avisos')!;
    const caja = aviso.querySelector('[data-caja]')!;
    let cobrado = false;
    const anotar = (texto: string, resultado: string, clase: string) => {
      const renglon = document.createElement('li');
      renglon.className = clase;
      renglon.append(Object.assign(document.createElement('span'), { textContent: texto }), Object.assign(document.createElement('span'), { textContent: resultado }));
      lista.append(renglon);
      if (lista.childElementCount > 3) lista.firstElementChild!.remove();
    };
    boton('aviso').addEventListener('click', (e) => {
      if (cobrado) {
        anotar('Aviso 8841', 'repetido', 'rebota');
        cartel.textContent = 'Ese aviso ya entró. No suma de nuevo.';
        return;
      }
      cobrado = true;
      caja.textContent = pesos(48000);
      anotar('Aviso 8841', 'entró', 'entra');
      cartel.textContent = 'Entró. Ahora mandalo otra vez.';
      (e.currentTarget as HTMLElement).textContent = 'Mandalo otra vez';
    });
    boton('trucho').addEventListener('click', () => {
      anotar('Aviso sin firma', 'rechazado', 'rebota');
      cartel.textContent = 'Sin firma válida no se le cree. No suma.';
    });
  }
}
