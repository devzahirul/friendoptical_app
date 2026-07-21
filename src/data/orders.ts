import { SEED_ADDRESSES } from '@/data/misc';
import { Order, OrderStatus, TimelineStep } from '@/types';

export const ORDER_STAGES: { key: OrderStatus; label: string }[] = [
  { key: 'placed', label: 'Order placed' },
  { key: 'confirmed', label: 'Order confirmed' },
  { key: 'lab', label: 'Lenses fitted & quality-checked' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'out', label: 'Out for delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export function buildTimeline(status: OrderStatus, at: Partial<Record<OrderStatus, string>> = {}): TimelineStep[] {
  const idx = ORDER_STAGES.findIndex((s) => s.key === status);
  return ORDER_STAGES.map((s, i) => ({
    key: s.key,
    label: s.label,
    done: idx >= 0 && i <= idx,
    at: at[s.key],
  }));
}

export const STATUS_LABEL: Record<OrderStatus, string> = {
  placed: 'Placed',
  confirmed: 'Confirmed',
  lab: 'In lens lab',
  shipped: 'Shipped',
  out: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  return_requested: 'Return requested',
};

export const SEED_ORDERS: Order[] = [
  {
    id: 'FO482913',
    placedAt: '2026-07-17T11:20:00',
    items: [
      { productId: 'e2', colorId: 'navy', sizeLabel: 'M', lensName: 'Single Vision Blu', qty: 1, unitPrice: 3199 },
    ],
    total: 3199,
    savings: 1000,
    paymentMethod: 'UPI',
    status: 'out',
    timeline: buildTimeline('out', {
      placed: '17 Jul, 11:20 AM',
      confirmed: '17 Jul, 11:26 AM',
      lab: '18 Jul, 4:10 PM',
      shipped: '19 Jul, 9:02 AM',
      out: 'Today, 8:15 AM',
    }),
    eta: 'Today, by 7:00 PM',
    courier: 'BlueDart',
    awb: 'BD4327716IN',
    address: SEED_ADDRESSES[0],
  },
  {
    id: 'FO391027',
    placedAt: '2026-06-08T15:44:00',
    items: [
      { productId: 's2', colorId: 'black', sizeLabel: 'M', qty: 1, unitPrice: 1499 },
    ],
    total: 1499,
    savings: 700,
    paymentMethod: 'COD',
    status: 'delivered',
    timeline: buildTimeline('delivered', {
      placed: '8 Jun, 3:44 PM',
      confirmed: '8 Jun, 3:51 PM',
      lab: '9 Jun, 12:20 PM',
      shipped: '10 Jun, 8:40 AM',
      out: '12 Jun, 9:05 AM',
      delivered: '12 Jun, 6:22 PM',
    }),
    courier: 'Delhivery',
    awb: 'DL2209184IN',
    address: SEED_ADDRESSES[0],
  },
];
