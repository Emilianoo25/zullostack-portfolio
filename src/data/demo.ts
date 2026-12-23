// La demo de la portada ("un pedido de punta a punta"). Son datos de ejemplo, no de un cliente.
// Todo lo que se ve (carta, comandas, ticket, chat y caja) sale de acá: si cambiás un precio, cambia en todos lados.

export const carta = {
  muzza: { nombre: 'Muzzarella', precio: 9800, costo: 5300, stock: 18 },
  fuga: { nombre: 'Fugazzeta', precio: 11600, costo: 6300, stock: 5 },
  napo: { nombre: 'Napolitana', precio: 11200, costo: 6100, stock: 11 },
  empa: { nombre: 'Empanadas x6', precio: 9000, costo: 4700, stock: 30 },
} as const;
type Producto = keyof typeof carta;

// El primero entra por la web; el segundo lo toma el agente por WhatsApp.
export const pedidos: { n: string; items: Producto[] }[] = [
  { n: '#0127', items: ['muzza', 'fuga'] },
  { n: '#0128', items: ['muzza'] },
];

export const pesos = (v: number) => '$ ' + v.toLocaleString('es-AR');
const sumar = (items: readonly Producto[], campo: 'precio' | 'costo') => items.reduce((t, i) => t + carta[i][campo], 0);
export const total = (i: number) => sumar(pedidos[i].items, 'precio');

// Cómo venía el día antes de estos dos pedidos.
const antes = { vendido: 184300, ganancia: 84300, pedidos: 23 };

/** Estado del local con los primeros `k` pedidos de la demo ya cargados. */
const local = (k: number) => {
  const hechos = pedidos.slice(0, k).flatMap((p) => p.items);
  const vendido = antes.vendido + sumar(hechos, 'precio');
  return {
    vendido,
    ganancia: antes.ganancia + sumar(hechos, 'precio') - sumar(hechos, 'costo'),
    pedidos: antes.pedidos + k,
    stock: (p: Producto) => carta[p].stock - hechos.filter((h) => h === p).length,
  };
};
export const dia = [local(0), local(1), local(2)];
