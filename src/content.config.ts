/**
 * Colecciones de contenido.
 * "celulares": un archivo JSON por producto en src/content/celulares/.
 * Esquema mínimo para el hero (TIENDA-18); se completa en TIENDA-20.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const celulares = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/celulares' }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      brand: z.string().min(1),
      /** Etiqueta visible: Nuevo, Oferta o Popular. */
      tag: z.enum(['Nuevo', 'Oferta', 'Popular']).optional(),
      /** El producto destacado aparece en el hero del inicio ("novedad del día"). */
      featured: z.boolean().default(false),
      available: z.boolean().default(true),
      description: z.string().min(1),
      /** 2 a 4 características cortas para el reverso de la tarjeta. Ej: "Chip A18 Pro". */
      highlights: z.array(z.string().min(1)).max(4).default([]),
      /** Precio por almacenamiento. El "desde" es el más bajo. */
      prices: z
        .array(z.object({ storage: z.string().min(1), price: z.number().positive() }))
        .min(1),
      colors: z
        .array(z.object({ name: z.string().min(1), hex: z.string().regex(/^#[0-9a-f]{6}$/i) }))
        .default([]),
      /** Fotos del producto (rutas relativas al JSON). Sin fotos se dibuja un celular genérico. */
      images: z.array(image()).default([]),
    }),
});

export const collections = { celulares };
