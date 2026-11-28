// Todo el contenido sale de acá. Cada dato se verificó en el código, en el sitio publicado o en el repo.

export type Foto = { src: string; ancho: number; alto: number; alt: string };

export type Caso = {
  slug: string;
  nombre: string;
  donde: string;
  url?: string;
  fotos: Foto[];
  nota?: string;
  negocio: { problema: string; solucion: string; cambio: string };
  tecnica: { flujo: string[]; decision: string; stack: string };
  prueba?: 'agente' | 'panel';
};

export const casos: Caso[] = [
  {
    slug: 'agentes',
    nombre: 'Agentes de WhatsApp',
    donde: 'Para una pizzería y un estudio jurídico',
    fotos: [{ src: '/obras/comandera.webp', ancho: 1440, alto: 900, alt: 'Comandera de la pizzería con pedidos de ejemplo ordenados por estado' }],
    nota: 'La comandera de la pizzería, con pedidos de ejemplo.',
    negocio: {
      problema: 'El dueño pasa el día contestando los mismos mensajes, y los pedidos llegan desordenados, mal escritos o en audio.',
      solucion: 'Un agente que contesta como el dueño, entiende el pedido aunque venga en audio y lo manda armado a una pantalla en la cocina. El dueño lo aprueba con un toque.',
      cambio: 'La cuenta la hace el sistema con los precios de la carta, nunca la IA, así que no hay precios inventados. Si el agente no entiende, le pasa la charla a una persona.',
    },
    tecnica: {
      flujo: [
        'Mensaje o audio por WhatsApp, con whatsapp-web.js',
        'Audio a texto con Groq Whisper',
        'Claude lee el pedido y devuelve productos y cantidades',
        'El código busca los precios en la carta y hace la cuenta',
        'Pedido guardado en SQLite',
        'Comandera en el navegador, servida con Express',
      ],
      decision: 'El modelo solo interpreta, nunca toca plata: el total sale de la base, así un error de la IA no puede cambiar un precio. El mismo agente también está armado como flujo de n8n.',
      stack: 'Node, Express, Claude API, Groq Whisper, SQLite, n8n',
    },
    prueba: 'agente',
  },
  {
    slug: 'mateo-sanitarios',
    nombre: 'Mateo Sanitarios',
    donde: 'Sanitarios y griferías, Villa Madero',
    url: 'https://mateo-sanitarios.vercel.app',
    fotos: [{ src: '/obras/mateo-sanitarios-cel.webp', ancho: 620, alto: 1342, alt: 'Catálogo de Mateo Sanitarios en el celular' }],
    negocio: {
      problema: 'Un catálogo sin panel obliga al dueño a llamar al programador cada vez que cambia un precio o llega un producto.',
      solucion: 'Un catálogo de 371 productos con panel propio. El dueño entra desde el celular y cambia precios, stock y fotos.',
      cambio: 'Lo que el dueño guarda se ve en la web al momento, sin esperar a nadie y sin pagar un abono por el panel.',
    },
    tecnica: {
      flujo: [
        'Panel /admin con sesión por cookie',
        'Acciones de servidor de Next.js que guardan cada cambio',
        'Postgres en Neon',
        'revalidatePath refresca el catálogo público al instante',
      ],
      decision: 'Panel propio en lugar de un CMS de terceros: el dueño ve solo lo que usa, con los nombres del local, y no hay mensualidad que pagar.',
      stack: 'Next.js 16, TypeScript, Postgres en Neon, Vercel',
    },
    prueba: 'panel',
  },
  {
    slug: 'olipizza',
    nombre: 'OliPizza',
    donde: 'Pizzería, Lomas del Mirador',
    url: 'https://olipizza.vercel.app',
    fotos: [
      { src: '/obras/ticket-cocina.webp', ancho: 480, alto: 981, alt: 'Ticket de cocina de OliPizza con un pedido de prueba' },
      { src: '/obras/ticket-delivery.webp', ancho: 480, alto: 981, alt: 'Ticket de delivery con el mismo pedido de prueba' },
    ],
    nota: 'Los dos tickets de un pedido de prueba.',
    negocio: {
      problema: 'Con los pedidos por mensaje, alguien tiene que anotarlos, pasar la cuenta y avisarle a la cocina y al delivery.',
      solucion: 'Una carta para pedir desde el celular y, atrás, el panel del local: pedidos, mostrador, stock, clientes y números del día.',
      cambio: 'Cada pedido sale impreso en dos tickets de 58 mm, uno para la cocina y otro para el delivery, sin copiar nada a mano.',
    },
    tecnica: {
      flujo: [
        'Carta con carrito en el celular',
        'El servidor Node recalcula el total con las mismas reglas de precios',
        'Postgres en Neon',
        'Panel del local en el navegador',
        'Ticket armado para térmica de 58 mm',
      ],
      decision: 'Las reglas de precios viven en un solo archivo que usan la página y el servidor, así el total que ve el cliente y el que se cobra no pueden diferir. El sistema ya se reusó entero para otra pizzería.',
      stack: 'Node, JavaScript, Postgres en Neon, Vercel',
    },
  },
  {
    slug: 'carpeta',
    nombre: 'La carpeta de listas',
    donde: 'Ferretería, Villa Madero',
    fotos: [{ src: '/obras/carpeta.webp', ancho: 1440, alto: 900, alt: 'Productos de varias listas de proveedores con los precios difuminados' }],
    nota: 'Los precios están difuminados porque son de los proveedores.',
    negocio: {
      problema: 'La ferretería trabajaba con listas de decenas de proveedores, cada una en su formato, y encontrar un precio llevaba su rato.',
      solucion: 'Una sola pantalla que busca entre 58.580 productos de 39 listas, calcula el precio de venta con la ganancia de cada rubro y arma el presupuesto para imprimir.',
      cambio: 'Ahora también anota las ventas del día y lee códigos de barras con el lector del mostrador.',
    },
    tecnica: {
      flujo: [
        'Listas de proveedores en Excel y PDF',
        'Cada formato se lee y se lleva a una misma forma',
        'Las listas quedan guardadas en el navegador del local',
        'Búsqueda, ganancia por rubro e IVA',
        'Presupuesto listo para imprimir',
      ],
      decision: 'Es un sitio estático, sin servidor ni base paga. El lector de códigos se distingue de una persona por el tiempo entre teclas: menos de 40 ms es el lector.',
      stack: 'JavaScript sin frameworks, sitio estático',
    },
  },
];

export type Item = {
  nombre: string;
  negocio: string;
  tecnica: string;
  estado?: 'En línea' | 'Demo' | 'Sin lanzar' | 'En desarrollo' | 'Uso interno' | 'Uso propio' | 'Código abierto';
  url?: string;
  repo?: string;
  foto?: string;
};

export const grupos: { id: string; titulo: string; items: Item[] }[] = [
  {
    id: 'webs',
    titulo: 'Webs y tiendas',
    items: [
      { nombre: 'Mateo Sanitarios', negocio: 'Catálogo de 371 productos con panel para el dueño.', tecnica: 'Next.js 16, Postgres en Neon', estado: 'En línea', url: 'https://mateo-sanitarios.vercel.app', foto: 'mateo-sanitarios-cel.webp' },
      { nombre: 'OliPizza', negocio: 'Carta para pedir desde el celular, con el panel del local atrás.', tecnica: 'Node, Postgres en Neon', estado: 'En línea', url: 'https://olipizza.vercel.app', foto: 'olipizza-cel.webp' },
      { nombre: 'El Goat Burger', negocio: 'Carta y pedidos de una hamburguesería a la parrilla.', tecnica: 'Node, Postgres', estado: 'En línea', url: 'https://el-goat-burger.vercel.app', foto: 'el-goat-burger-cel.webp' },
      { nombre: 'Hell’s Pizza', negocio: 'Carrito y cobro con Mercado Pago.', tecnica: 'Node puro sin dependencias, Mercado Pago', estado: 'En línea', url: 'https://hells-pizza.vercel.app', foto: 'hells-pizza-cel.webp' },
      { nombre: 'Mugi’s Pizzas', negocio: 'Carta de una pizzería casera; cada botón abre el WhatsApp con el pedido escrito.', tecnica: 'Astro', estado: 'En línea', url: 'https://mugis-web.vercel.app', foto: 'mugis-web-cel.webp' },
      { nombre: 'Dulce Ruby', negocio: 'Catálogo de mini donas y chipitas, con pedido por WhatsApp y panel para la dueña.', tecnica: 'Astro, Preact, Supabase', estado: 'En línea', url: 'https://dulces-ruby.vercel.app', repo: 'Dulces-Ruby', foto: 'dulces-ruby-cel.webp' },
      { nombre: 'AGARA', negocio: 'Sitio de la asociación de abogados, con el pedido de afiliación.', tecnica: 'HTML, CSS y JavaScript', estado: 'En línea', url: 'https://agara.vercel.app', repo: 'agara', foto: 'agara-cel.webp' },
      { nombre: 'Sanitarios Báez', negocio: 'Tienda con carrito y un asistente con IA que recomienda productos.', tecnica: 'Next.js, Claude API, Upstash', estado: 'Demo', url: 'https://sanitarios-baez.vercel.app', repo: 'sanitarios-baez', foto: 'sanitarios-baez-cel.webp' },
      { nombre: 'Relio Group', negocio: 'Sitio en inglés para una distribuidora entre Estados Unidos y Argentina.', tecnica: 'HTML, CSS y JavaScript, sin build', estado: 'Sin lanzar', url: 'https://relio-group-site.vercel.app', foto: 'relio-group-site-cel.webp' },
      { nombre: 'Los Chicos', negocio: 'Tienda de una pizzería de Villa Madero, con pedidos, Mercado Pago y la caja del local.', tecnica: 'Node, Postgres, Mercado Pago, 22 pruebas', estado: 'En desarrollo' },
    ],
  },
  {
    id: 'sistemas',
    titulo: 'Sistemas y paneles',
    items: [
      { nombre: 'Panel de Mateo Sanitarios', negocio: 'El dueño cambia precios, stock y fotos desde el celular.', tecnica: 'Next.js, acciones de servidor, Neon', estado: 'En línea' },
      { nombre: 'Panel de OliPizza', negocio: 'Pedidos, mostrador, stock, clientes, números del día y tickets para la térmica.', tecnica: 'Node, Postgres, impresión de 58 mm', estado: 'En línea' },
      { nombre: 'Panel de El Goat Burger', negocio: 'Ventas, ranking de productos y horas pico.', tecnica: 'Node, Postgres', estado: 'En línea' },
      { nombre: 'La carpeta de listas', negocio: '58.580 productos de 39 proveedores en una búsqueda, con ventas del día y lector de códigos.', tecnica: 'JavaScript, lectura de Excel y PDF', estado: 'Uso interno' },
      { nombre: 'Motor A', negocio: 'Central donde el dueño ve sus chats de WhatsApp y aprueba lo que redacta el agente.', tecnica: 'Next.js, Supabase, n8n', estado: 'Sin lanzar' },
    ],
  },
  {
    id: 'agentes',
    titulo: 'Agentes y automatizaciones',
    items: [
      { nombre: 'Agente para pizzería', negocio: 'Toma pedidos en texto y audio y los manda a la cocina.', tecnica: 'Node, Claude API, Groq Whisper, SQLite' },
      { nombre: 'Agente para estudio jurídico', negocio: 'Atiende consultas por WhatsApp y manda recordatorios.', tecnica: 'Node, Claude API' },
      { nombre: 'Agente de pizzería en n8n', negocio: 'El mismo agente armado como flujo, probado de punta a punta.', tecnica: 'n8n, Claude Haiku' },
      { nombre: 'Revisor de webs', negocio: 'Cada 3 días revisa que las webs de mis clientes anden y me manda un mail.', tecnica: 'Node, n8n', estado: 'Uso interno' },
    ],
  },
  {
    id: 'apps',
    titulo: 'Apps',
    items: [
      { nombre: 'ZulloFin', negocio: 'Mi app de plata con asistente por voz. La uso todos los días.', tecnica: 'Expo, React Native, SQLite, Supabase, más de 240 tests', estado: 'Uso propio', foto: 'zullofin-alfred.webp' },
      { nombre: 'AGARAPP', negocio: 'App de la abogacía argentina para iOS, Android y web.', tecnica: 'Expo, TypeScript, Supabase, 107 migraciones', estado: 'En desarrollo', foto: 'agarapp.webp' },
      { nombre: 'Juegos de AGARAPP', negocio: 'Juegos de ingenio adentro de la app.', tecnica: 'Unity y C#', estado: 'En desarrollo' },
    ],
  },
  {
    id: 'propias',
    titulo: 'Herramientas propias',
    items: [
      { nombre: 'Agencia de webs', negocio: 'Una fila de locales donde se arma una web por vez, con turnero y buzón desde el celular.', tecnica: 'Node, Claude Code, Cloudflare Pages', estado: 'Uso interno' },
      { nombre: 'Skill de animaciones', negocio: 'Reglas para que los agentes de IA animen interfaces con criterio.', tecnica: 'Skill para Claude Code', estado: 'Código abierto', repo: 'professional-animations-skill' },
    ],
  },
  {
    id: 'primeros',
    titulo: 'Primeros trabajos',
    items: [
      { nombre: 'Flame Pizzería', negocio: 'Una de mis primeras webs de pizzería, en mayo de 2026.', tecnica: 'HTML, CSS y JavaScript', url: 'https://flame-pizzeria-alpha.vercel.app', repo: 'flame-pizzeria' },
      { nombre: 'CRUD de Pokémon', negocio: 'Mi primera app con API propia, en enero de 2026.', tecnica: 'Node, Express y base de datos', repo: 'CRUD-POKEMON-PF' },
      { nombre: 'Repostería', negocio: 'Uno de mis primeros sitios para un negocio, en 2025.', tecnica: 'HTML y CSS', repo: 'Reposteria' },
      { nombre: 'Prep course de Henry', negocio: 'Donde arranqué, en 2023.', tecnica: 'JavaScript', repo: 'PrepCourse-Henry' },
    ],
  },
];

export type Trabajo = { cuando: string; nombre: string; url?: string; que: string; con: string };

export const trabajos: Trabajo[] = [
  { cuando: 'Desde agosto 2026', nombre: 'AGARAPP', que: 'App de la abogacía argentina para iOS, Android y web desde el mismo código. Más de 1.000 archivos, 107 migraciones y reglas de acceso en cada tabla. MVP en desarrollo.', con: 'TypeScript, Expo, Supabase, Unity y C#' },
  { cuando: 'Desde mayo 2026', nombre: 'ZulloFin', que: 'Mi app de finanzas con asistente por voz. La uso todos los días. Más de 240 tests.', con: 'TypeScript, Expo, SQLite, Supabase' },
  { cuando: 'Noviembre 2026', nombre: 'Los Chicos', que: 'Tienda de pizzería con pedidos, Mercado Pago y la caja del local. En desarrollo.', con: 'Node, Postgres, Mercado Pago' },
  { cuando: 'Noviembre 2026', nombre: 'Dulce Ruby', url: 'https://dulces-ruby.vercel.app', que: 'Catálogo de mini donas con pedido por WhatsApp y panel para la dueña.', con: 'Astro, Preact, Supabase' },
  { cuando: 'Octubre 2026', nombre: 'OliPizza', url: 'https://olipizza.vercel.app', que: 'Carta, pedidos, panel del local, stock y tickets para térmica de 58 mm.', con: 'Node, Postgres' },
  { cuando: 'Abril a octubre 2026', nombre: 'Mateo Sanitarios', url: 'https://mateo-sanitarios.vercel.app', que: 'Catálogo de 371 productos con panel donde el dueño maneja precios, stock y fotos.', con: 'Next.js, Postgres en Neon' },
  { cuando: 'Septiembre a noviembre 2026', nombre: 'La carpeta de listas', que: '58.580 productos de 39 listas de proveedores en una sola búsqueda, con ganancia por rubro, presupuesto para imprimir, ventas y lector de códigos.', con: 'JavaScript' },
  { cuando: 'Septiembre 2026', nombre: 'Motor A', que: 'Central de mensajes: el dueño ve sus chats de WhatsApp y aprueba lo que redacta el agente.', con: 'Next.js, Supabase, n8n' },
  { cuando: 'Septiembre 2026', nombre: 'El Goat Burger', url: 'https://el-goat-burger.vercel.app', que: 'Carta, pedidos y panel con ventas, ranking de productos y horas pico.', con: 'Node, Postgres' },
  { cuando: 'Agosto 2026', nombre: 'Hell’s Pizza', url: 'https://hells-pizza.vercel.app', que: 'Punto de venta con cobro por Mercado Pago, sin dependencias.', con: 'Node, Mercado Pago' },
  { cuando: 'Junio y julio 2026', nombre: 'Agentes de WhatsApp', que: 'Toman pedidos en texto y audio, los mandan a una pantalla de cocina y escalan a una persona cuando hace falta. El total lo calcula el código.', con: 'Node, Claude API, Groq Whisper, SQLite, n8n' },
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
};
