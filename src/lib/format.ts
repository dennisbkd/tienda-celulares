import { SITE } from '@/config/site';

/** Formatea un monto con la moneda de la tienda: "$ 1.099,00". */
export function money(amount: number): string {
  return (
    SITE.currency +
    ' ' +
    amount.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );
}
