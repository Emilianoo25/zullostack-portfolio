import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Un archivo .md por proyecto. Para sumar uno: npm run proyecto -- "Nombre" https://la-web.com
const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: z.object({
    nombre: z.string(),
    tipo: z.enum(['web', 'app']),
    // Capas que tiene además de la web: incluye: [panel] o [panel, agente]
    incluye: z.array(z.enum(['panel', 'agente'])).default([]),
    fecha: z.string().regex(/^\d{4}-\d{2}$/, 'La fecha va como "2026-11"'),
    stack: z.string(),
    lugar: z.string().optional(),
    estado: z.enum(['En línea', 'Demo', 'Sin lanzar', 'En desarrollo', 'Uso interno', 'Uso propio', 'Código abierto']).optional(),
    url: z.string().url().optional(),
    repo: z.string().optional(),
    foto: z.string().optional(),
    destacado: z.boolean().default(false),
  }),
});

export const collections = { proyectos };
