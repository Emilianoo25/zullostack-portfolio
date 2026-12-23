// Lo que se vende en la portada: web, panel, sistema y agente. Sin marcas de clientes: se explica qué hace, no para quién se hizo.
// Las webs, en cambio, son proyectos con nombre: están en src/content/proyectos.

import type { Estado } from './operacion';

// El panel maneja lo que muestra la web.
export const paneles: { titulo: string; texto: string }[] = [
  { titulo: 'Pedidos', texto: 'Te entran solos desde la web y ves en qué está cada uno: por confirmar, en cocina o listo. Los que son para más tarde te vuelven a aparecer a tiempo.' },
  { titulo: 'Precios, stock y fotos', texto: 'Cambiás un precio o subís una foto desde el celular y la web ya lo muestra. Cada venta descuenta del stock sola.' },
  { titulo: 'Tickets', texto: 'La comanda de cocina y la de delivery salen en la impresora térmica apenas confirmás el pedido.' },
  { titulo: 'Ventas y caja', texto: 'Cuánto vendiste por día, por hora y por forma de pago, qué es lo que más sale y el cierre de caja.' },
  { titulo: 'Clientes', texto: 'Quién te compra y cuánto gastó en la semana o en el mes. Los reconoce por el teléfono.' },
];

// El sistema es el mostrador: lo que usa el dueño cuando le vienen a comprar.
export const sistemas: { titulo: string; texto: string; estado?: Estado }[] = [
  { titulo: 'Listas de proveedores', texto: 'Subís el Excel o el PDF que te manda cada proveedor y encontrás cualquier producto con su costo, tu ganancia y quién lo tiene más barato.' },
  { titulo: 'Presupuestos', texto: 'Lo armás con el nombre del cliente y lo imprimís numerado, con los datos de tu negocio. Lo que te deja de ganancia lo ves solo vos.' },
  { titulo: 'Cobros', texto: 'Efectivo, débito o cuotas, cada uno con su recargo, así la comisión no se come tu ganancia. Si te pagan con QR, lo mostrás en la pantalla.' },
  { titulo: 'Fiado', texto: 'Quién te debe, cuánto y desde cuándo, con un botón para recordárselo por WhatsApp.' },
  { titulo: 'Lector de códigos', texto: 'Pasás la pistola por el código de barras y el producto aparece con su precio.' },
  { titulo: 'Factura de ARCA', texto: 'Arma el comprobante con la letra y el IVA que corresponden. La conexión está hecha; falta emitir la primera con el certificado de un cliente.', estado: 'En desarrollo' },
];

export const agentes: { nombre: string; para: string; texto: string; estado: Estado }[] = [
  { nombre: 'Agente de pedidos', para: 'Pizzerías, hamburgueserías y rotiserías', texto: 'Toma pedidos por WhatsApp, escritos o en audio, y los manda a una pantalla con alarma donde el local los aprueba con un toque. También agenda los que son para más tarde.', estado: 'Piloto' },
  { nombre: 'Agente mayorista y minorista', para: 'Distribuidoras y comercios que venden por mayor', texto: 'Le contesta a cada uno con su lista, la de mostrador o la mayorista. Lee los precios del mismo lugar que la web: si cambiás uno, el agente ya lo sabe.', estado: 'Piloto' },
  { nombre: 'Asesor dentro de la web', para: 'Tiendas con muchos productos', texto: 'Está en tu página. El cliente le cuenta qué necesita y le recomienda productos de tu catálogo.', estado: 'Disponible' },
  { nombre: 'Agente de consultas y recordatorios', para: 'Estudios y consultorios', texto: 'Contesta las preguntas de siempre por WhatsApp y les manda los recordatorios a tus clientes sin que te tengas que acordar vos.', estado: 'En desarrollo' },
  { nombre: 'Alma, la app de chats', para: 'Negocios que quieren ver y contestar ellos mismos', texto: 'Todos tus chats de WhatsApp en una app, para contestar desde ahí. Se contrata aparte del agente.', estado: 'En desarrollo' },
];

// Lo que tienen todos los agentes de WhatsApp.
export const garantias: string[] = [
  'No inventan: dicen solo lo que está cargado, como la carta, los precios, los horarios y las zonas.',
  'La cuenta la hace el sistema con tus precios, no la IA.',
  'Entienden audios.',
  'Si contestás vos, se callan. Si el cliente pide hablar con una persona, te pasan el chat.',
];
