import { findProduct, lensOptionsFor } from '@/data/products';
import { CartItem, Coupon, LensPackage, Product } from '@/types';

export interface CartLine {
  item: CartItem;
  product: Product;
  lens?: LensPackage;
  unitPrice: number;
  lineTotal: number;
}

export function buildLines(items: CartItem[]): CartLine[] {
  const lines: CartLine[] = [];
  for (const item of items) {
    const product = findProduct(item.productId);
    if (!product) continue;
    const lens = item.lensId
      ? lensOptionsFor(product).find((l) => l.id === item.lensId)
      : undefined;
    const unitPrice = product.price + (lens?.price ?? 0);
    lines.push({ item, product, lens, unitPrice, lineTotal: unitPrice * item.qty });
  }
  return lines;
}

export interface Totals {
  subtotal: number;
  mrpSavings: number;
  goldBogo: number;
  couponOff: number;
  delivery: number;
  codFee: number;
  total: number;
  youSave: number;
  freeDeliveryGap: number;
}

const FREE_DELIVERY_MIN = 999;
const DELIVERY_FEE = 99;
export const COD_FEE = 49;

/** Single source of truth for money math — shared by cart, checkout and order creation. */
export function computeTotals(
  lines: CartLine[],
  opts: { coupon?: Coupon | null; isGold: boolean; cod?: boolean }
): Totals {
  const subtotal = lines.reduce((a, l) => a + l.lineTotal, 0);
  const mrpSavings = lines.reduce(
    (a, l) => a + Math.max(0, l.product.mrp - l.product.price) * l.item.qty,
    0
  );

  // Gold BOGO: with 2+ frame units in the cart, the cheapest frame unit is free.
  let goldBogo = 0;
  if (opts.isGold) {
    const units: number[] = [];
    for (const l of lines) {
      if (l.product.category === 'contacts') continue;
      for (let i = 0; i < l.item.qty; i++) units.push(l.unitPrice);
    }
    if (units.length >= 2) goldBogo = Math.min(...units);
  }

  const base = subtotal - goldBogo;
  let couponOff = 0;
  const c = opts.coupon;
  if (c && base >= (c.minOrder ?? 0)) {
    couponOff =
      c.kind === 'flat'
        ? c.value
        : Math.min(Math.round((base * c.value) / 100), c.maxOff ?? Number.MAX_SAFE_INTEGER);
    couponOff = Math.min(couponOff, base);
  }

  const afterDiscounts = base - couponOff;
  const delivery = afterDiscounts === 0 || afterDiscounts >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  const codFee = opts.cod ? COD_FEE : 0;
  const total = afterDiscounts + delivery + codFee;

  return {
    subtotal,
    mrpSavings,
    goldBogo,
    couponOff,
    delivery,
    codFee,
    total,
    youSave: mrpSavings + goldBogo + couponOff,
    freeDeliveryGap: Math.max(0, FREE_DELIVERY_MIN - afterDiscounts),
  };
}

/** Count of BOGO-eligible frame units (non-contacts) in the cart. */
export function frameUnitCount(lines: CartLine[]): number {
  return lines.reduce(
    (a, l) => a + (l.product.category === 'contacts' ? 0 : l.item.qty),
    0
  );
}
