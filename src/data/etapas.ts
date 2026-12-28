// Las cuatro problemáticas de un negocio y las etapas para crecer. Las usan el inicio (Problemas.astro) y /perfil.
// Las imágenes salen de scripts/portada-3d/local.py: es siempre el mismo local, de la mañana a la noche.

export interface Etapa {
  n: number; cielo: string; noche?: boolean; alt: string;
  dolor: string; solucion: string; mensaje: string;
  titulo: string; hoy: string; hago: string;
}

export const etapas: Etapa[] = [
  {
    n: 1, cielo: '#cfdbd8', alt: 'Un local chico a la mañana, sin cartel y con la persiana a medio levantar, al lado de un terreno vacío.',
    dolor: 'Anoto todo en papel',
    solucion: 'Te hago el sistema.',
    mensaje: 'Hola, hoy anoto todo en papel y quiero ordenar mi negocio.',
    titulo: 'Ordenar la casa',
    hoy: 'La libreta sabe quién te debe y el stock está en tu cabeza.',
    hago: 'Paso todo a un sistema con tus productos y tus precios.',
  },
  {
    n: 2, cielo: '#f7c948', alt: 'El mismo local al mediodía, recién pintado, con cartel, toldo, plantas y un código QR en la puerta.',
    dolor: 'Nadie me encuentra',
    solucion: 'Te hago la página y te pongo en Google.',
    mensaje: 'Hola, tengo un negocio y cuesta que me encuentren. Quiero ver cómo arrancar.',
    titulo: 'Que te encuentren',
    hoy: 'Te conoce la cuadra. El resto busca en Google y encuentra a otro.',
    hago: 'Tu página, tu ficha de Google y un plan para tus redes.',
  },
  {
    n: 3, cielo: '#f2915c', alt: 'El local a la tarde, con cajones de fruta, un pizarrón que dice Hoy pedí por la web y la bici de reparto.',
    dolor: 'Me miran y no compran',
    solucion: 'Te dejo el pedido a un toque.',
    mensaje: 'Hola, me miran pero no me compran. Quiero ver qué se puede mejorar.',
    titulo: 'Que te compren',
    hoy: 'Te preguntan “¿precio?”, contestás a la noche y ya compraron en otro lado.',
    hago: 'Precio a la vista y pedido armado, directo a tu WhatsApp o tu panel.',
  },
  {
    n: 4, cielo: '#2b3563', noche: true, alt: 'El local de noche, el doble de grande, con un salón al lado, mesas en la vereda y una guirnalda de luces.',
    dolor: 'Compran y no vuelven',
    solucion: 'Te aviso a quién escribirle.',
    mensaje: 'Hola, mis clientes compran una vez y no vuelven. Quiero trabajar en eso.',
    titulo: 'Que vuelvan',
    hoy: 'Te compró una vez, quedó contento y no sabés quién es.',
    hago: 'El sistema te muestra quién dejó de venir. Le damos un motivo: puntos, un aviso o un premio.',
  },
];
