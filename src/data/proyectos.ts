// Datos del perfil (/perfil). Los proyectos de la portada están en src/content/proyectos.

export type Trabajo = { cuando: string; nombre: string; url?: string; que: string; con: string };

export const trabajos: Trabajo[] = [
  { cuando: 'Desde agosto 2026', nombre: 'AGARAPP', que: 'App para abogados de todo el país, en iOS, Android y web. En desarrollo.', con: 'TypeScript, Expo, Supabase, Unity y C#' },
  { cuando: 'Desde mayo 2026', nombre: 'ZulloFin', que: 'App propia de finanzas personales con asistente por voz. La uso todos los días.', con: 'TypeScript, Expo, SQLite, Supabase' },
  { cuando: 'Noviembre 2026', nombre: 'Los Chicos', url: 'https://los-chicos-pizzeria.vercel.app', que: 'Tienda de pizzería con pedidos, Mercado Pago y la caja del local.', con: 'Node, Postgres, Mercado Pago' },
  { cuando: 'Noviembre 2026', nombre: 'Dulce Ruby', url: 'https://dulces-ruby.vercel.app', que: 'Catálogo de mini donas con pedido por WhatsApp y panel para la dueña.', con: 'Astro, Preact, Supabase' },
  { cuando: 'Octubre 2026', nombre: 'OliPizza', url: 'https://olipizza.vercel.app', que: 'Carta para pedir desde el celular, panel del local, stock y tickets para la impresora de cocina.', con: 'Node, Postgres' },
  { cuando: 'Abril a octubre 2026', nombre: 'Mateo Sanitarios', url: 'https://mateo-sanitarios.vercel.app', que: 'Catálogo de 371 productos y un panel donde el dueño cambia precios, stock y fotos.', con: 'Next.js, Postgres en Neon' },
  { cuando: 'Septiembre a noviembre 2026', nombre: 'La carpeta de listas', que: '58.580 productos de 39 proveedores en una sola búsqueda, con ganancia por rubro, presupuestos para imprimir y lector de códigos.', con: 'JavaScript' },
  { cuando: 'Septiembre 2026', nombre: 'Alma, la app de chats', que: 'El dueño ve sus chats de WhatsApp en una app y aprueba lo que redacta el agente.', con: 'Next.js, Supabase, n8n' },
  { cuando: 'Septiembre 2026', nombre: 'El Goat Burger', url: 'https://el-goat-burger.vercel.app', que: 'Carta, pedidos y un panel con ventas, ranking de productos y horas pico.', con: 'Node, Postgres' },
  { cuando: 'Agosto 2026', nombre: 'Hell’s Pizza', url: 'https://hells-pizza.vercel.app', que: 'Punto de venta con cobro por Mercado Pago.', con: 'Node, Mercado Pago' },
  { cuando: 'Junio y julio 2026', nombre: 'Agentes de WhatsApp', que: 'Toman pedidos por texto o audio, los mandan a la pantalla de cocina y te pasan el chat cuando hace falta. La cuenta la hace el sistema, no la IA.', con: 'Node, Claude API, Groq Whisper, SQLite, n8n' },
  { cuando: 'Julio 2026', nombre: 'Mugi’s Pizzas', url: 'https://mugis-web.vercel.app', que: 'Carta donde cada botón abre WhatsApp con el pedido ya escrito.', con: 'Astro' },
  { cuando: 'Mayo a julio 2026', nombre: 'Sanitarios Báez', url: 'https://sanitarios-baez.vercel.app', que: 'Tienda con carrito y un asesor con IA que recomienda productos.', con: 'Next.js, Claude API, Upstash' },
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
