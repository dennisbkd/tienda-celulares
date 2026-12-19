import { getCollection, type CollectionEntry } from 'astro:content';

export type Celular = CollectionEntry<'celulares'>;

/** Forma de la tarjeta en el masonry de "Más novedades". */
export type FlipVariant = 'normal' | 'tall' | 'wide';

/** Precio más bajo del producto (el "desde"). */
export function fromPrice(product: Celular): number {
  return Math.min(...product.data.prices.map((p) => p.price));
}

/** URL de la página del producto (src/pages/celulares/[slug].astro, TIENDA-21). */
export function productUrl(product: Celular): string {
  return `/celulares/${product.id}`;
}

/**
 * Producto del hero: el marcado como destacado y disponible.
 * Si no hay ninguno marcado, usa el primer producto disponible.
 */
export async function getFeatured(): Promise<Celular | undefined> {
  const available = await getCollection('celulares', (p) => p.data.available);
  const featured = available.filter((p) => p.data.featured);
  if (featured.length > 1) {
    console.warn(
      `[catálogo] Hay ${featured.length} productos con "featured": true ` +
        `(${featured.map((p) => p.id).join(', ')}). Se usa el primero; deja solo uno.`,
    );
  }
  return featured[0] ?? available[0];
}

/** Precio anterior más bajo (para mostrar la oferta tachada), si hay. */
export function compareAtFrom(product: Celular): number | undefined {
  const option = product.data.prices.find((p) => p.price === fromPrice(product));
  return option?.compareAtPrice;
}

/** Nombres visibles de cada especificación, en el orden en que se muestran. */
const SPEC_LABELS: Record<keyof Celular['data']['specs'], string> = {
  display: 'Pantalla',
  chip: 'Procesador',
  ram: 'Memoria RAM',
  mainCamera: 'Cámara principal',
  frontCamera: 'Cámara frontal',
  battery: 'Batería',
  os: 'Sistema operativo',
  connectivity: 'Conectividad',
  weight: 'Peso',
  waterResistance: 'Resistencia al agua',
};

/** Filas de la ficha técnica: solo las especificaciones que el producto tiene completas. */
export function specRows(product: Celular): { label: string; value: string }[] {
  const specs = product.data.specs;
  return (Object.keys(SPEC_LABELS) as (keyof typeof SPEC_LABELS)[]).flatMap((key) => {
    const value = specs[key];
    return value ? [{ label: SPEC_LABELS[key], value }] : [];
  });
}
