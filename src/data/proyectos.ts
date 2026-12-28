// Datos del perfil (/perfil). Los de la página de trabajos están en src/content/proyectos.
// Van solo los que están a la venta: OliPizza, Mateo Sanitarios, Sanitarios Báez y el sistema de Forfai.

export type Trabajo = { nombre: string; url: string; foto: string; que: string };

export const demoFerreteria = 'https://molde-ferreteria.emi-webs.workers.dev';

export const trabajos: Trabajo[] = [
  { nombre: 'OliPizza', foto: 'olipizza-cel.webp', url: 'https://olipizza.vercel.app', que: 'Carta para pedir desde el celular, panel del local, stock y tickets para la impresora de cocina.' },
  { nombre: 'Mateo Sanitarios', foto: 'mateo-sanitarios-cel.webp', url: 'https://mateo-sanitarios.vercel.app', que: 'Catálogo de 371 productos y un panel donde el dueño cambia precios, stock y fotos.' },
  { nombre: 'Sanitarios Báez', foto: 'sanitarios-baez-cel.webp', url: 'https://sanitarios-baez.vercel.app', que: 'Tienda con carrito y un asesor que recomienda productos según lo que buscás.' },
  { nombre: 'Sistema de Forfai', foto: 'forfai-cel.webp', url: demoFerreteria, que: 'El mostrador de una ferretería: 58.580 productos de 39 proveedores en una sola búsqueda. Podés probar una copia con datos de ejemplo.' },
];

export const herramientas: { que: string; donde: string }[] = [
  { que: 'TypeScript, React y Next.js', donde: 'Mateo Sanitarios, Sanitarios Báez' },
  { que: 'Node.js', donde: 'OliPizza' },
  { que: 'Postgres, Neon y Supabase', donde: 'Mateo Sanitarios, OliPizza, sistema de Forfai' },
  { que: 'Lectura de Excel y PDF', donde: 'Sistema de Forfai' },
  { que: 'Claude API', donde: 'Sanitarios Báez' },
  { que: 'Astro y Blender', donde: 'Este sitio' },
  { que: 'Vercel, Cloudflare y Git', donde: 'Publicación y control de versiones' },
];
