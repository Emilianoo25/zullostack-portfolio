// Las cuatro etapas de un negocio que crece. Las usan el cierre del inicio (Local.astro) y /perfil.
// Las imágenes salen de scripts/portada-3d/local.py: es siempre el mismo local, de la mañana a la noche.
export interface Etapa {
  n: number; cielo: string; noche?: boolean; alt: string;
  dolor: string; respuesta: string; mensaje: string;
  titulo: string; hoy: string; hago: string; miramos: string;
}

export const etapas: Etapa[] = [
  {
    n: 1, cielo: '#cfdbd8', alt: 'Un local chico a la mañana, sin cartel y con la persiana a medio levantar, al lado de un terreno vacío.',
    dolor: 'Anoto todo en papel', respuesta: 'Empezamos por tu panel o tu sistema: precios, stock, fiado y caja en un solo lugar.',
    mensaje: 'Hola, hoy anoto todo en papel y quiero ordenar mi negocio.',
    titulo: 'Ordenar la casa',
    hoy: 'La libreta sabe quién te debe, el precio nuevo está en un papelito y el stock, en tu cabeza.',
    hago: 'Paso todo a un sistema hecho para vos, con tus productos y tus precios. Lo manejás desde el celular.',
    miramos: 'Cuánto te deja cada producto y cuánto te deben.',
  },
  {
    n: 2, cielo: '#f7c948', alt: 'El mismo local al mediodía, recién pintado, con cartel, toldo, plantas y un código QR en la puerta.',
    dolor: 'Nadie me encuentra', respuesta: 'Empezamos por tu web y tu ficha de Google, para que aparezcas cuando alguien cerca busca lo que vendés.',
    mensaje: 'Hola, tengo un negocio y cuesta que me encuentren. Quiero ver cómo arrancar.',
    titulo: 'Que te encuentren',
    hoy: 'Te conoce la cuadra. El que vive a diez calles busca en Google y aparece otro.',
    hago: 'Tu web, tu ficha de Google con fotos, horario y reseñas contestadas, y un plan de videos cortos de tu laburo.',
    miramos: 'Cuánta gente te buscó, te llamó o te escribió.',
  },
  {
    n: 3, cielo: '#f2915c', alt: 'El local a la tarde, con cajones de fruta, un pizarrón que dice Hoy pedí por la web y la bici de reparto.',
    dolor: 'Me miran y no compran', respuesta: 'Empezamos por acortar el camino: del video al pedido en un toque, con el precio a la vista.',
    mensaje: 'Hola, me miran pero no me compran. Quiero ver qué se puede mejorar.',
    titulo: 'Que te compren',
    hoy: 'Te preguntan “¿precio?”, contestás a la noche y ya compraron en otro lado.',
    hago: 'Precio a la vista y pedido armado, que te llega por WhatsApp o al panel. También reviso qué ofrecés junto: el combo, el envío, el agregado.',
    miramos: 'De cada diez que escriben, cuántos compran y cuánto gastan.',
  },
  {
    n: 4, cielo: '#2b3563', noche: true, alt: 'El local de noche, el doble de grande, con un salón al lado, mesas en la vereda y una guirnalda de luces.',
    dolor: 'Compran y no vuelven', respuesta: 'Empezamos por saber quién te compra y hace cuánto, para escribirle con un motivo de verdad.',
    mensaje: 'Hola, mis clientes compran una vez y no vuelven. Quiero trabajar en eso.',
    titulo: 'Que vuelvan',
    hoy: 'Alguien te compró una vez y quedó contento, pero no sabés quién es ni cuándo vino por última vez.',
    hago: 'El sistema te muestra quién hace rato que no compra. Armamos el motivo para escribirle: lo que lleva siempre, algo nuevo, una fecha.',
    miramos: 'Cuántos volvieron este mes y cada cuánto.',
  },
];
