import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Cada proyecto es un archivo en src/content/figuritas. Para sumar uno: npm run figurita -- "Nombre" https://la-web
const figuritas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/figuritas' }),
  schema: z.object({
    nombre: z.string(),
    tipo: z.enum(['web', 'sistema', 'agente', 'app', 'herramienta', 'primeros']),
    fecha: z.string().regex(/^\d{4}-\d{2}$/, 'La fecha va como "2026-11"'),
    stack: z.string(),
    lugar: z.string().optional(),
    estado: z.enum(['En línea', 'Demo', 'Sin lanzar', 'En desarrollo', 'Uso interno', 'Uso propio', 'Código abierto']).optional(),
    url: z.string().url().optional(),
    repo: z.string().optional(),
    foto: z.string().optional(),
    brillante: z.boolean().default(false),
  }),
});

export const collections = { figuritas };
