/**
 * Puente hacia el carrito (TIENDA-24).
 * La página de producto pide "agregar al carrito" con un evento del navegador;
 * el store del carrito (TIENDA-24) lo escuchará y guardará el producto.
 * Así la página de producto no depende de cómo se implemente el carrito.
 */

/** Nombre del evento que se dispara en `window`. */
export const CART_ADD_EVENT = 'cart:add';

/** Lo que la página de producto envía al carrito. */
export interface CartAddRequest {
  /** Id del producto = nombre del archivo (ej. "iphone-16-pro-max"). */
  productId: string;
  name: string;
  storage: string;
  /** Vacío si el producto no tiene colores. */
  color?: string;
  /** Precio de una unidad con el almacenamiento elegido. */
  unitPrice: number;
  quantity: number;
}

/** Pide agregar un producto al carrito. */
export function requestAddToCart(item: CartAddRequest): void {
  window.dispatchEvent(new CustomEvent<CartAddRequest>(CART_ADD_EVENT, { detail: item }));
}
