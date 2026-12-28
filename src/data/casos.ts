// Los casos de /perfil, sin nombre de cliente. Va solo lo que está en los repos; lo que falte confirmar se escribe [DATO A COMPLETAR]
// y scripts/check-copy.mjs corta el build si eso llega a la página.

export type Estado = 'Disponible' | 'Piloto' | 'En desarrollo';

export type Caso = {
  id: 'cola' | 'listas' | 'aviso';
  rubro: string;
  frase: string;
  solucion: string;
  alcance: { texto: string; estado: Estado }[];
};

export const casos: Caso[] = [
  {
    id: 'cola',
    rubro: 'Pizzería con reparto propio',
    frase: 'Un pedido, un ticket.',
    solucion: 'Todo entra a un mismo panel y la cocina recibe los tickets de a uno.',
    alcance: [{ texto: 'Tienda, panel, stock y reparto', estado: 'Disponible' }],
  },
  {
    id: 'listas',
    rubro: 'Ferretería con 39 listas de precios',
    frase: 'Cada lista en su idioma, una sola búsqueda.',
    solucion: 'Junté 39 listas en Excel y PDF. Buscás una vez y ves quién lo tiene más barato.',
    alcance: [
      { texto: '58.580 productos en una búsqueda', estado: 'Disponible' },
      { texto: 'Factura de ARCA: conexión hecha, falta el certificado', estado: 'En desarrollo' },
    ],
  },
  {
    id: 'aviso',
    rubro: 'Taller de chapa y pintura',
    frase: 'El aviso llega dos veces. La plata entra una.',
    solucion: 'Los bancos repiten avisos. Mi sistema los verifica y suma cada pago una sola vez.',
    alcance: [
      { texto: 'Órdenes, costos y finanzas', estado: 'Piloto' },
      { texto: 'Lectura de fotos y cobros automáticos', estado: 'En desarrollo' },
    ],
  },
];
