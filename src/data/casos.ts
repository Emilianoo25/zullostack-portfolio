// Los casos del inicio, sin nombre de cliente. Va solo lo que está en los repos; lo que falte confirmar se escribe [DATO A COMPLETAR]
// y scripts/check-copy.mjs corta el build si eso llega a la página.

export type Estado = 'Disponible' | 'Piloto' | 'En desarrollo';

export type Caso = {
  id: 'cola' | 'listas' | 'aviso';
  rubro: string;
  frase: string;
  traba: string;
  solucion: string;
  piezas: string[];
  alcance: { texto: string; estado: Estado }[];
};

export const casos: Caso[] = [
  {
    id: 'cola',
    rubro: 'Pizzería con reparto propio',
    frase: 'Un pedido, un ticket.',
    traba: 'La web, el mostrador y el reparto generan pedidos a la vez, y la impresora de cocina es una sola.',
    solucion: 'Todo entra a un mismo panel. Una cola saca los tickets de a uno, con pausa entre cada uno, y el stock se descuenta por tamaño y por masa.',
    piezas: ['Node', 'Postgres', 'impresora térmica de 58 mm', 'cola de impresión', 'control de caídas cada 30 minutos'],
    alcance: [{ texto: 'Tienda, panel, stock y reparto', estado: 'Disponible' }],
  },
  {
    id: 'listas',
    rubro: 'Ferretería con 39 listas de precios',
    frase: 'Cada lista en su idioma, una sola búsqueda.',
    traba: 'Cada proveedor manda su Excel o su PDF como quiere: otra columna, otro descuento, otro IVA.',
    solucion: 'Una receta de lectura por proveedor. Cada precio se controla contra la misma lista (sin IVA por 1,21 tiene que dar con IVA) y lo que no cierra queda anotado para revisar.',
    piezas: ['JavaScript', 'Supabase', 'lectura de Excel y PDF', 'servicios web de ARCA'],
    alcance: [
      { texto: '58.580 productos en una búsqueda', estado: 'Disponible' },
      { texto: 'Factura de ARCA: conexión hecha, falta el certificado', estado: 'En desarrollo' },
    ],
  },
  {
    id: 'aviso',
    rubro: 'Taller de chapa y pintura',
    frase: 'El aviso llega dos veces. La plata entra una.',
    traba: 'Los bancos y las billeteras repiten los avisos de pago. Si el sistema los suma todos, la caja miente.',
    solucion: 'Cada aviso trae una firma que se verifica, y un número que la base acepta una sola vez. Cada rol ve solamente lo suyo.',
    piezas: ['Next.js', 'Supabase con permisos por fila', 'webhooks con firma HMAC', 'lectura de fotos con IA'],
    alcance: [
      { texto: 'Órdenes, costos y finanzas', estado: 'Piloto' },
      { texto: 'Lectura de fotos y cobros automáticos', estado: 'En desarrollo' },
    ],
  },
];
