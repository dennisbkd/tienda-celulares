/**
 * Colecciones de contenido (TIENDA-20).
 *
 * "celulares": un archivo JSON por producto en src/content/celulares/.
 * - El NOMBRE DEL ARCHIVO es la URL: "iphone-16-pro-max.json" → /celulares/iphone-16-pro-max
 *   (solo minúsculas, números y guiones).
 * - Si un producto tiene un campo faltante, mal escrito o con un valor inválido,
 *   el build se detiene con un mensaje en español que dice qué archivo y qué campo revisar.
 * Guía para agregar productos: README → "Cómo agregar un celular".
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Texto obligatorio con mensajes claros. */
const text = (campo: string) =>
  z
    .string({
      error: (iss) =>
        iss.input === undefined ? `Falta "${campo}".` : `"${campo}" debe ser un texto entre comillas.`,
    })
    .trim()
    .min(1, `"${campo}" no puede estar vacío.`);

/** Precio en la moneda de la tienda (número, sin símbolo ni puntos de miles). */
const money = (campo: string) =>
  z
    .number({
      error: (iss) =>
        iss.input === undefined
          ? `Falta "${campo}".`
          : `"${campo}" debe ser un número sin comillas ni símbolo, por ejemplo 1099.`,
    })
    .positive(`"${campo}" debe ser mayor que 0.`);

const priceOption = z
  .object({
    /** Ej: "128 GB", "256 GB", "1 TB". */
    storage: text('storage (almacenamiento)'),
    price: money('price (precio)'),
    /** Precio anterior, para mostrar la oferta tachada. Debe ser mayor que "price". */
    compareAtPrice: money('compareAtPrice (precio anterior)').optional(),
  })
  .strict()
  .refine((p) => p.compareAtPrice === undefined || p.compareAtPrice > p.price, {
    error: '"compareAtPrice" (precio anterior) debe ser mayor que "price".',
    path: ['compareAtPrice'],
  });

/** Ficha técnica: todos opcionales; se muestran solo los que estén completos. */
const specs = z
  .object({
    display: text('specs.display (pantalla)').optional(), // "6,9 pulgadas Super Retina XDR"
    chip: text('specs.chip (procesador)').optional(), // "A18 Pro"
    ram: text('specs.ram').optional(), // "8 GB"
    mainCamera: text('specs.mainCamera (cámara principal)').optional(), // "48 MP Fusion"
    frontCamera: text('specs.frontCamera (cámara frontal)').optional(),
    battery: text('specs.battery (batería)').optional(),
    os: text('specs.os (sistema)').optional(), // "iOS 18"
    connectivity: text('specs.connectivity (conectividad)').optional(), // "5G, Wi‑Fi 7, USB‑C"
    weight: text('specs.weight (peso)').optional(),
    waterResistance: text('specs.waterResistance (resistencia al agua)').optional(),
  })
  .strict();

const celulares = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/celulares' }),
  schema: ({ image }) =>
    z
      .object({
        name: text('name (nombre)'),
        brand: text('brand (marca)'),
        /** Etiqueta visible en tarjetas y hero. */
        tag: z
          .enum(['Nuevo', 'Oferta', 'Popular'], {
            error: '"tag" debe ser "Nuevo", "Oferta" o "Popular" (o no ponerlo).',
          })
          .optional(),
        /** El destacado aparece en el hero del inicio ("novedad del día"). Solo uno a la vez. */
        featured: z.boolean({ error: '"featured" debe ser true o false.' }).default(false),
        /** false = se oculta de la tienda sin borrar el archivo. */
        available: z.boolean({ error: '"available" debe ser true o false.' }).default(true),
        /** Texto propio de la tienda (no copiado del fabricante): ayuda al SEO. */
        description: text('description (descripción)').pipe(
          z.string().min(40, '"description" es muy corta: escribe al menos 40 caracteres.'),
        ),
        /** 2 a 4 características cortas para el reverso de la tarjeta. */
        highlights: z
          .array(text('highlights'))
          .max(4, '"highlights" admite como máximo 4 características.')
          .default([]),
        /** Precio por almacenamiento. El "desde" es el más bajo. */
        prices: z
          .array(priceOption, { error: 'Falta "prices" (lista de almacenamientos con precio).' })
          .min(1, '"prices" necesita al menos un almacenamiento con precio.')
          .refine((list) => new Set(list.map((p) => p.storage.toLowerCase())).size === list.length, {
            error: 'Hay un almacenamiento repetido en "prices".',
          }),
        colors: z
          .array(
            z
              .object({
                name: text('colors.name (nombre del color)'),
                hex: z
                  .string()
                  .regex(/^#[0-9a-f]{6}$/i, 'El color "hex" debe tener el formato #RRGGBB, por ejemplo #1F5F86.'),
              })
              .strict(),
          )
          .default([]),
        specs: specs.default({}),
        /** Fotos (rutas relativas al JSON, ej. "./iphone-16.avif"). Sin fotos se dibuja un celular genérico. */
        images: z.array(image()).default([]),
        /** SEO opcional: si faltan, se arman solos con el nombre y la descripción (TIENDA-32). */
        seoTitle: text('seoTitle').pipe(z.string().max(60, '"seoTitle" debe tener 60 caracteres o menos.')).optional(),
        seoDescription: text('seoDescription')
          .pipe(z.string().max(160, '"seoDescription" debe tener 160 caracteres o menos.'))
          .optional(),
      })
      // Un campo con un nombre mal escrito (ej. "prise") también detiene el build.
      .strict(),
});

export const collections = { celulares };
