/**
 * Compra en la página de producto (TIENDA-21): precio, color, almacenamiento, cantidad
 * y "Agregar al carrito". El precio cambia según el almacenamiento elegido.
 * Se renderiza en el servidor con el almacenamiento más barato elegido, así el precio
 * se ve aunque el JavaScript todavía no haya cargado.
 * "Agregar al carrito" envía el pedido con requestAddToCart (el carrito llega en TIENDA-24).
 */
import { useId, useState } from 'react';
import { money } from '@/lib/format';
import { requestAddToCart } from '@/lib/cart';

interface PriceOption {
  storage: string;
  price: number;
  compareAtPrice?: number;
}

interface ColorOption {
  name: string;
  hex: string;
}

interface Props {
  productId: string;
  name: string;
  prices: PriceOption[];
  colors: ColorOption[];
}

const MAX_QUANTITY = 10;

export default function ProductPurchase({ productId, name, prices, colors }: Props) {
  const uid = useId();
  const cheapest = prices.reduce((min, p) => (p.price < min.price ? p : min), prices[0]);

  const [storage, setStorage] = useState(cheapest.storage);
  const [color, setColor] = useState(colors[0]?.name ?? '');
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState('');

  const option = prices.find((p) => p.storage === storage) ?? cheapest;

  const changeQuantity = (next: number) => {
    setQuantity(Math.min(MAX_QUANTITY, Math.max(1, next)));
    setConfirmation('');
  };

  const addToCart = () => {
    requestAddToCart({
      productId,
      name,
      storage: option.storage,
      color: color || undefined,
      unitPrice: option.price,
      quantity,
    });
    const variant = [option.storage, color].filter(Boolean).join(', ');
    setConfirmation(`Agregaste ${quantity} × ${name} (${variant}) al carrito.`);
  };

  return (
    <div className="flex flex-col gap-7">
      {/* Precio del almacenamiento elegido */}
      <div aria-live="polite" aria-atomic="true">
        <p className="text-fg-strong m-0 text-3xl font-bold tracking-tight">
          {money(option.price)}
        </p>
        {option.compareAtPrice !== undefined && (
          <p className="m-0 mt-1 flex flex-wrap items-baseline gap-x-3 text-sm">
            <span className="text-fg-muted">
              <span className="sr-only">Precio anterior: </span>
              <s>{money(option.compareAtPrice)}</s>
            </span>
            <span className="text-tag font-semibold">
              Ahorras {money(option.compareAtPrice - option.price)}
            </span>
          </p>
        )}
      </div>

      {/* Color */}
      {colors.length > 0 && (
        <fieldset className="m-0 border-0 p-0">
          <legend className="text-fg-soft mb-3 p-0 text-sm">
            Color: <span className="text-fg-strong font-semibold">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {colors.map((c) => (
              <label key={c.name} className="relative cursor-pointer" title={c.name}>
                <input
                  type="radio"
                  name={`${uid}-color`}
                  value={c.name}
                  checked={color === c.name}
                  onChange={() => {
                    setColor(c.name);
                    setConfirmation('');
                  }}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="border-line-strong peer-checked:ring-link ring-offset-bg peer-focus-visible:outline-link block size-9 rounded-full border ring-offset-2 peer-checked:ring-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Almacenamiento */}
      {prices.length > 1 ? (
        <fieldset className="m-0 border-0 p-0">
          <legend className="text-fg-soft mb-3 p-0 text-sm">Almacenamiento</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {prices.map((p) => (
              <label key={p.storage} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${uid}-storage`}
                  value={p.storage}
                  checked={storage === p.storage}
                  onChange={() => {
                    setStorage(p.storage);
                    setConfirmation('');
                  }}
                  className="peer sr-only"
                />
                <span className="border-line-strong hover:bg-hover peer-checked:border-link peer-checked:bg-selected peer-focus-visible:outline-link flex min-h-16 flex-col justify-center rounded-2xl border px-4 py-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                  <span className="text-fg-strong font-semibold">{p.storage}</span>
                  <span className="text-fg-soft text-sm">{money(p.price)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="text-fg-soft m-0 text-sm">
          Almacenamiento: <span className="text-fg-strong font-semibold">{option.storage}</span>
        </p>
      )}

      {/* Cantidad */}
      <div className="flex flex-col gap-3">
        <span id={`${uid}-qty`} className="text-fg-soft text-sm">
          Cantidad
        </span>
        <div role="group" aria-labelledby={`${uid}-qty`} className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => changeQuantity(quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Quitar uno"
            className="border-line-strong text-fg-strong hover:bg-hover flex size-11 cursor-pointer items-center justify-center rounded-full border text-xl transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>
          <output aria-live="polite" className="text-fg-strong w-10 text-center text-lg font-semibold">
            {quantity}
          </output>
          <button
            type="button"
            onClick={() => changeQuantity(quantity + 1)}
            disabled={quantity >= MAX_QUANTITY}
            aria-label="Agregar uno"
            className="border-line-strong text-fg-strong hover:bg-hover flex size-11 cursor-pointer items-center justify-center rounded-full border text-xl transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
          {quantity > 1 && (
            <span className="text-fg-soft ml-2 text-sm">
              Total: <span className="text-fg-strong font-semibold">{money(option.price * quantity)}</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={addToCart}
          className="bg-btn text-btn-fg hover:bg-btn-hover inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full px-8 text-[17px] font-semibold transition-colors"
        >
          Agregar al carrito
        </button>
        <p role="status" className="text-fg-soft m-0 min-h-5 text-sm">
          {confirmation}
        </p>
      </div>
    </div>
  );
}
