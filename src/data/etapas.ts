// Las cuatro problemáticas de un negocio y las etapas para crecer. Las usan el inicio (Problemas.astro) y /perfil.
// Las imágenes salen de scripts/portada-3d/local.py: es siempre el mismo local, de la mañana a la noche.
// Lo que dicen las piezas sale del motor de la agencia (agencia-web/motor/CONTRATO.md) y de los sistemas ya hechos.
import type { Estado } from './casos';
import { demoFerreteria } from './proyectos';

export interface Etapa {
  n: number; cielo: string; noche?: boolean; alt: string;
  dolor: string; solucion: string; resumen: string; mensaje: string;
  piezas: { titulo: string; texto: string; estado?: Estado }[];
  prueba?: { texto: string; url: string; foto?: string; nota?: string };
  titulo: string; hoy: string; hago: string; miramos: string;
}

export const etapas: Etapa[] = [
  {
    n: 1, cielo: '#cfdbd8', alt: 'Un local chico a la mañana, sin cartel y con la persiana a medio levantar, al lado de un terreno vacío.',
    dolor: 'Anoto todo en papel',
    solucion: 'Te armo tu sistema.',
    resumen: 'Ventas, costos, stock y cuentas en un solo lugar, con tus productos y tus precios. Lo usás desde el celular o la compu.',
    piezas: [
      { titulo: 'Ventas y caja', texto: 'Cobrás en efectivo, transferencia, tarjeta o QR. Al cerrar el turno sabés si falta plata.' },
      { titulo: 'Control de costos', texto: 'Cuánto te sale cada producto, cuánto te deja y qué precio ponerle.' },
      { titulo: 'Stock', texto: 'Cada venta lo descuenta sola. Lo que se está por terminar te aparece marcado.' },
      { titulo: 'Fiado y cuentas', texto: 'Quién te debe, cuánto y desde cuándo, con un botón para recordárselo por WhatsApp.' },
      { titulo: 'Proveedores', texto: 'Subís la lista en Excel o PDF y ves quién lo tiene más barato. También queda anotado lo que les debés.' },
      { titulo: 'Presupuestos y tickets', texto: 'Los armás con tus precios y los imprimís con los datos de tu negocio.' },
      { titulo: 'Números', texto: 'Cuánto vendiste, qué sale más y a qué hora. Lo que deja plata y lo que junta polvo.' },
      { titulo: 'Factura de ARCA', texto: 'La conexión está hecha. Falta emitir la primera con el certificado de un cliente.', estado: 'En desarrollo' },
    ],
    prueba: { texto: 'Probá el sistema de una ferretería', url: demoFerreteria, foto: '/obras/forfai-compu.webp', nota: 'Es una copia con datos de ejemplo. Tocá todo, no se rompe nada.' },
    mensaje: 'Hola, hoy anoto todo en papel y quiero ordenar mi negocio.',
    titulo: 'Ordenar la casa',
    hoy: 'La libreta sabe quién te debe, el precio nuevo está en un papelito y el stock, en tu cabeza.',
    hago: 'Paso todo a un sistema hecho para vos, con tus productos y tus precios. Lo manejás desde el celular.',
    miramos: 'Cuánto te deja cada producto y cuánto te deben.',
  },
  {
    n: 2, cielo: '#f7c948', alt: 'El mismo local al mediodía, recién pintado, con cartel, toldo, plantas y un código QR en la puerta.',
    dolor: 'Nadie me encuentra',
    solucion: 'Te hago la web y la ficha de Google.',
    resumen: 'Así aparecés cuando alguien cerca busca lo que vendés. Y con las redes te conoce el que todavía no te estaba buscando.',
    piezas: [
      { titulo: 'Tu web', texto: 'Tu carta o tu catálogo, hecho a medida de tu negocio y pensado para el celular.' },
      { titulo: 'Tu ficha de Google', texto: 'Horario, fotos, rubro y reseñas contestadas. Tenerla es gratis.' },
      { titulo: 'Tus redes', texto: 'Es lo que hoy más gente nueva te trae. Te paso qué filmar, qué decir y cuándo subirlo.' },
      { titulo: 'Publicidad, si hace falta', texto: 'Primero lo gratis. Si conviene pautar, la plata la ponés vos directo y ves cada peso.' },
    ],
    prueba: { texto: 'Mirá la web de Mateo Sanitarios', url: 'https://mateo-sanitarios.vercel.app' },
    mensaje: 'Hola, tengo un negocio y cuesta que me encuentren. Quiero ver cómo arrancar.',
    titulo: 'Que te encuentren',
    hoy: 'Te conoce la cuadra. El que vive a diez calles busca en Google y aparece otro.',
    hago: 'Tu web, tu ficha de Google con fotos, horario y reseñas contestadas, y un plan para tus redes con videos cortos de tu laburo.',
    miramos: 'Cuánta gente te buscó, te llamó o te escribió.',
  },
  {
    n: 3, cielo: '#f2915c', alt: 'El local a la tarde, con cajones de fruta, un pizarrón que dice Hoy pedí por la web y la bici de reparto.',
    dolor: 'Me miran y no compran',
    solucion: 'Hago que comprarte sea fácil.',
    resumen: 'Si para saber un precio hay que escribirte y esperar, compran en otro lado. Acorto el camino del video al pedido.',
    piezas: [
      { titulo: 'Precio a la vista', texto: 'Lo cambiás vos desde el panel y la web lo muestra al toque. Lo que no hay, no se vende.' },
      { titulo: 'Pedido armado', texto: 'Tu cliente elige, suma y manda. Te llega por WhatsApp o al panel con el total hecho.' },
      { titulo: 'Combos y promos', texto: 'Reviso qué ofrecés junto: el combo, el agregado, el descuento por llevar más.' },
      { titulo: 'Reparto', texto: 'Asignás el envío y el repartidor ve la dirección en el mapa de su celular, sin bajar una app.' },
    ],
    prueba: { texto: 'Mirá cómo se pide en OliPizza', url: 'https://olipizza.vercel.app' },
    mensaje: 'Hola, me miran pero no me compran. Quiero ver qué se puede mejorar.',
    titulo: 'Que te compren',
    hoy: 'Te preguntan “¿precio?”, contestás a la noche y ya compraron en otro lado.',
    hago: 'Precio a la vista y pedido armado, que te llega por WhatsApp o al panel. También reviso qué ofrecés junto: el combo, el envío, el agregado.',
    miramos: 'De cada diez que escriben, cuántos compran y cuánto gastan.',
  },
  {
    n: 4, cielo: '#2b3563', noche: true, alt: 'El local de noche, el doble de grande, con un salón al lado, mesas en la vereda y una guirnalda de luces.',
    dolor: 'Compran y no vuelven',
    solucion: 'Les damos un motivo para volver.',
    resumen: 'El que ya te compró es el más fácil de traer. El sistema lo reconoce y vos le escribís en el momento justo.',
    piezas: [
      { titulo: 'Puntos y premios', texto: 'Tu cliente suma con cada compra, con un QR o con el DNI, y se lleva un cupón al completar.' },
      { titulo: 'Avisos a tiempo', texto: 'Si una bolsa dura 30 días, a los 25 te avisa para que le escribas antes de que compre en otro lado.' },
      { titulo: 'Quién dejó de venir', texto: 'Ves hace cuánto que no compra cada uno y qué suele llevar.' },
      { titulo: 'Un juego en tu web', texto: 'Uno corto, hecho para tu negocio, con premio. La gente entra a jugar y de paso ve lo que vendés.' },
    ],
    mensaje: 'Hola, mis clientes compran una vez y no vuelven. Quiero trabajar en eso.',
    titulo: 'Que vuelvan',
    hoy: 'Alguien te compró una vez y quedó contento, pero no sabés quién es ni cuándo vino por última vez.',
    hago: 'El sistema te muestra quién hace rato que no compra. Armamos el motivo para que vuelva: puntos, un aviso a tiempo o un juego con premio en tu web.',
    miramos: 'Cuántos volvieron este mes y cada cuánto.',
  },
];
