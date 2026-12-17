/**
 * Datos globales de la tienda. Un solo lugar para cambiarlos.
 * Los valores entre corchetes se completan en TIENDA-37.
 */
export const SITE = {
  /** Nombre completo (títulos, footer, Google). */
  name: 'iPlace SCZ Store',
  /** Nombre corto (header, menú). */
  shortName: 'iPlace',
  /** Línea bajo el nombre en el logo completo. */
  tagline: 'SCZ Store',
  description: 'Celulares nuevos con envío y compra directa por WhatsApp.',
  locale: 'es',
  /** Número en formato internacional, sin "+", espacios ni guiones. Ej: 5917XXXXXXX */
  // NÚMERO DE PRUEBA, no es real: WhatsApp dirá que no existe. Reemplazar por el de la tienda (TIENDA-37).
  whatsapp: '59100000000',
  currency: '$',
  /** Datos de contacto del footer. Vacío = no se muestra. Se completan en TIENDA-37. */
  email: '',
  address: '',
  hours: '',
  /** Redes sociales: URL completa. Vacío = no se muestra. */
  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },
} as const;

/** Enlaces del menú lateral. Las páginas se crean en los próximos sprints. */
export const NAV = [
  { label: 'Novedades', href: '/' },
  { label: 'Celulares', href: '/celulares' },
  { label: 'Accesorios', href: '/accesorios' },
  { label: 'Ofertas', href: '/ofertas' },
  { label: 'Soporte', href: '/soporte' },
] as const;

/** Enlaces de ayuda y legales del footer (las páginas se crean en TIENDA-40). */
export const FOOTER_LINKS = {
  ayuda: [
    { label: 'Envíos y retiro', href: '/envios' },
    { label: 'Garantía y devoluciones', href: '/garantia' },
    { label: 'Preguntas frecuentes', href: '/preguntas-frecuentes' },
    { label: 'Contacto', href: '/contacto' },
  ],
  legal: [{ label: 'Política de privacidad', href: '/privacidad' }],
} as const;
