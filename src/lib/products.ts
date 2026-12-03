import { getCollection, type CollectionEntry } from 'astro:content';

export type Celular = CollectionEntry<'celulares'>;

/** Forma de la tarjeta en el masonry de "Más novedades". */
export type FlipVariant = 'normal' | 'tall' | 'wide';

/** Precio más bajo del producto (el "desde"). */
export function fromPrice(product: Celular): number {
  return Math.min(...product.data.prices.map((p) => p.price));
}

/** URL de la página del producto (se crea en TIENDA-21). */
export function productUrl(product: Celular): string {
  return `/celulares/${product.id}`;
}

/**
 * Producto del hero: el marcado como destacado y disponible.
 * Si no hay ninguno marcado, usa el primer producto disponible.
 */
export async function getFeatured(): Promise<Celular | undefined> {
  const available = await getCollection('celulares', (p) => p.data.available);
  return available.find((p) => p.data.featured) ?? available[0];
}
