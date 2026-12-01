// Lo que se vende en la portada: web, panel, sistema y agente. Sin marcas de clientes: se explica qué hace, no para quién se hizo.
// Las webs, en cambio, son proyectos con nombre: están en src/content/proyectos.

export const paneles: { titulo: string; texto: string }[] = [
  { titulo: 'Pedidos', texto: 'Entran solos desde la web con su estado: por confirmar, en cocina y listo. Los que son para más tarde vuelven a aparecer a tiempo.' },
  { titulo: 'Precios, stock y fotos', texto: 'Cambiás un precio o subís una foto desde el celular y la web se actualiza. Cada venta descuenta el stock sola.' },
  { titulo: 'Tickets', texto: 'La comanda de cocina y la de delivery salen en la impresora térmica apenas confirmás el pedido.' },
  { titulo: 'Ventas y caja', texto: 'Lo vendido por día, por hora y por forma de pago, lo que más sale y el cierre de cada día.' },
  { titulo: 'Clientes', texto: 'Quién te compra y cuánto gastó en la semana o en el mes, reconocido por su teléfono.' },
];

// El sistema es el mostrador: lo que usa el dueño cuando le vienen a comprar.
export const sistemas: { titulo: string; texto: string }[] = [
  { titulo: 'Listas de proveedores', texto: 'Cargás el Excel o el PDF de cada proveedor y encontrás cualquier producto con su costo y tu ganancia.' },
  { titulo: 'Presupuestos', texto: 'Lo armás con el nombre del cliente y sale impreso con tu logo, numerado y con la forma de pago.' },
  { titulo: 'Cobros', texto: 'Efectivo, transferencia, débito o crédito en cuotas. El recargo del banco va aparte, así no se come tu ganancia. Y el QR de Mercado Pago en la pantalla.' },
  { titulo: 'Facturación', texto: 'Cada venta queda anotada con cómo te pagaron y arma su factura, lista para conectar con ARCA.' },
  { titulo: 'Fiado', texto: 'Quién te debe, cuánto y desde cuándo, con un botón para recordárselo por WhatsApp.' },
  { titulo: 'Lector de códigos', texto: 'Pasás la pistola por el producto y aparece con su precio. Lo vinculás una vez y queda.' },
];

export const agentes: { nombre: string; para: string; texto: string; estado?: string }[] = [
  { nombre: 'Agente de pedidos', para: 'Pizzerías, hamburgueserías y rotiserías', texto: 'Toma pedidos por WhatsApp en texto y en audio y los manda a una pantalla con alarma, donde el local los aprueba con un toque. También agenda los que son para más tarde.' },
  { nombre: 'Agente mayorista y minorista', para: 'Distribuidoras y comercios que venden por mayor', texto: 'Atiende con las dos listas de precios, la de mostrador y la mayorista, leídas en vivo del mismo lugar que la web. Si cambiás un precio, el agente ya lo sabe.' },
  { nombre: 'Asesor dentro de la web', para: 'Tiendas con muchos productos', texto: 'Un asistente en la misma página que entiende lo que busca el cliente y le recomienda productos del catálogo.' },
  { nombre: 'Agente de consultas y recordatorios', para: 'Estudios y consultorios', texto: 'Responde las preguntas de siempre por WhatsApp y manda los recordatorios solo.' },
  { nombre: 'Central de chats', para: 'Negocios que quieren revisar cada respuesta', texto: 'Todos los chats de WhatsApp en un lugar: el agente escribe la respuesta y vos la aprobás antes de que salga.', estado: 'En desarrollo' },
];

// Lo que tienen todos los agentes de WhatsApp.
export const garantias: string[] = [
  'Solo dicen lo que está cargado: carta, precios, horarios y zonas.',
  'El total lo calcula el sistema con tus precios, no la IA.',
  'Entienden audios.',
  'Si contestás vos, se callan; si el cliente pide una persona, te pasan el chat.',
];
