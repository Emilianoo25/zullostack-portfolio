// Datos del perfil (/perfil). Los proyectos de la portada están en src/content/proyectos.

export type Trabajo = { cuando: string; nombre: string; url?: string; que: string; con: string };

export const trabajos: Trabajo[] = [
  { cuando: 'Desde agosto 2026', nombre: 'AGARAPP', que: 'App de la abogacía argentina para iOS, Android y web desde el mismo código. Más de 1.000 archivos, 107 migraciones y reglas de acceso en cada tabla. MVP en desarrollo.', con: 'TypeScript, Expo, Supabase, Unity y C#' },
  { cuando: 'Desde mayo 2026', nombre: 'ZulloFin', que: 'App propia de finanzas con asistente por voz, en uso todos los días. Más de 240 tests.', con: 'TypeScript, Expo, SQLite, Supabase' },
  { cuando: 'Noviembre 2026', nombre: 'Los Chicos', que: 'Tienda de pizzería con pedidos, Mercado Pago y la caja del local. En desarrollo.', con: 'Node, Postgres, Mercado Pago' },
  { cuando: 'Noviembre 2026', nombre: 'Dulce Ruby', url: 'https://dulces-ruby.vercel.app', que: 'Catálogo de mini donas con pedido por WhatsApp y panel para la dueña.', con: 'Astro, Preact, Supabase' },
  { cuando: 'Octubre 2026', nombre: 'OliPizza', url: 'https://olipizza.vercel.app', que: 'Carta, pedidos, panel del local, stock y tickets para térmica de 58 mm.', con: 'Node, Postgres' },
  { cuando: 'Abril a octubre 2026', nombre: 'Mateo Sanitarios', url: 'https://mateo-sanitarios.vercel.app', que: 'Catálogo de 371 productos con panel donde el dueño maneja precios, stock y fotos.', con: 'Next.js, Postgres en Neon' },
  { cuando: 'Septiembre a noviembre 2026', nombre: 'La carpeta de listas', que: '58.580 productos de 39 listas de proveedores en una sola búsqueda, con ganancia por rubro, presupuesto para imprimir, ventas y lector de códigos.', con: 'JavaScript' },
  { cuando: 'Septiembre 2026', nombre: 'Motor A', que: 'Central de mensajes: el dueño ve sus chats de WhatsApp y aprueba lo que redacta el agente.', con: 'Next.js, Supabase, n8n' },
  { cuando: 'Septiembre 2026', nombre: 'El Goat Burger', url: 'https://el-goat-burger.vercel.app', que: 'Carta, pedidos y panel con ventas, ranking de productos y horas pico.', con: 'Node, Postgres' },
  { cuando: 'Agosto 2026', nombre: 'Hell’s Pizza', url: 'https://hells-pizza.vercel.app', que: 'Punto de venta con cobro por Mercado Pago, sin dependencias.', con: 'Node, Mercado Pago' },
  { cuando: 'Junio y julio 2026', nombre: 'Agentes de WhatsApp', que: 'Toman pedidos en texto y audio, los mandan a una pantalla de cocina y le pasan el chat a una persona cuando hace falta. La cuenta la hace el sistema, no la IA.', con: 'Node, Claude API, Groq Whisper, SQLite, n8n' },
  { cuando: 'Julio 2026', nombre: 'Mugi’s Pizzas', url: 'https://mugis-web.vercel.app', que: 'Carta con pedido armado por WhatsApp desde cada botón.', con: 'Astro' },
  { cuando: 'Mayo a julio 2026', nombre: 'Sanitarios Báez', url: 'https://sanitarios-baez.vercel.app', que: 'Demo de tienda con carrito y asistente con IA.', con: 'Next.js, Claude API, Upstash' },
];

export const herramientas: { que: string; donde: string }[] = [
  { que: 'TypeScript, React y Next.js', donde: 'Mateo Sanitarios, Sanitarios Báez, Motor A' },
  { que: 'Astro', donde: 'Mugi’s, Dulce Ruby y este sitio' },
  { que: 'React Native y Expo', donde: 'ZulloFin, AGARAPP' },
  { que: 'Node.js y Express', donde: 'Agentes de WhatsApp, OliPizza, El Goat, Hell’s Pizza, Los Chicos' },
  { que: 'Postgres, Supabase con RLS, Neon, SQLite', donde: 'AGARAPP, Mateo Sanitarios, OliPizza, Dulce Ruby, ZulloFin' },
  { que: 'Claude API, Groq Whisper, n8n, MCP', donde: 'Agentes de WhatsApp, Motor A, revisor de webs, ZulloFin' },
  { que: 'Mercado Pago y webhooks', donde: 'Hell’s Pizza, OliPizza, Los Chicos' },
  { que: 'Unity y C#', donde: 'Juegos de AGARAPP' },
  { que: 'Jest, Vercel, EAS, Git', donde: 'Todos los anteriores' },
];

export const contacto = {
  email: 'emipitukino25@outlook.es',
  instagram: 'https://instagram.com/Emiliano__25',
  github: 'https://github.com/Emilianoo25',
  whatsapp: 'https://wa.me/5491166784168',
  telefono: '11 6678-4168',
};
