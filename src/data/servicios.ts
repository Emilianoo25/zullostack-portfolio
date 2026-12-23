// Lo que se vende en la portada: web, panel, sistema y crecimiento. Sin marcas de clientes: se explica qué hace, no para quién se hizo.
// Las webs, en cambio, son proyectos con nombre: están en src/content/proyectos.

import type { Estado } from './casos';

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

// Crecimiento: lo que se hace cuando el negocio ya está ordenado. Es un servicio nuevo, sin resultados propios para mostrar todavía.
export const crecimiento: { titulo: string; texto: string }[] = [
  { titulo: 'Tu ficha de Google', texto: 'Horarios, fotos, rubro y reseñas al día, para aparecer cuando alguien cerca busca lo que vendés. Tenerla es gratis.' },
  { titulo: 'Qué subir y cuándo', texto: 'Un plan por mes con ideas de tu rubro. Te paso el guion: qué filmar, qué decir y cómo cerrar. Lo filmás con tu celular.' },
  { titulo: 'Del video al pedido', texto: 'Cada publicación lleva a tu web o a tu WhatsApp, con el precio a la vista.' },
  { titulo: 'Clientes que vuelven', texto: 'El sistema te dice quién hace rato que no compra. Le escribimos con un motivo de verdad, no con una cadena.' },
  { titulo: 'Publicidad, si hace falta', texto: 'Primero lo gratis. Si conviene pautar, la plata la ponés vos directo en Instagram o Google, y ves cada peso.' },
  { titulo: 'Las cuentas del mes', texto: 'Cuántos escribieron, cuántos compraron y cuántos volvieron. Lo que no funcionó, se cambia.' },
];
