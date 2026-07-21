import { create } from 'zustand';

import { buildTimeline, SEED_ORDERS } from '@/data/orders';
import { SEED_ADDRESSES } from '@/data/misc';
import {
  Address,
  CartItem,
  Coupon,
  EyeTestBooking,
  Order,
  OrderLine,
  Prescription,
} from '@/types';
import { addDays, genId, shortDate } from '@/utils/format';

// ——— Cart ———

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  addItem: (i: Omit<CartItem, 'key' | 'qty'>) => void;
  removeItem: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  applyCoupon: (c: Coupon) => void;
  clearCoupon: () => void;
  clear: () => void;
}

export const useCart = create<CartState>((set) => ({
  items: [],
  coupon: null,
  addItem: (i) =>
    set((s) => {
      const key = [i.productId, i.colorId, i.sizeLabel, i.lensId ?? ''].join('|');
      const existing = s.items.find((x) => x.key === key);
      if (existing) {
        return {
          items: s.items.map((x) => (x.key === key ? { ...x, qty: x.qty + 1 } : x)),
        };
      }
      return { items: [...s.items, { ...i, key, qty: 1 }] };
    }),
  removeItem: (key) => set((s) => ({ items: s.items.filter((x) => x.key !== key) })),
  setQty: (key, qty) =>
    set((s) => ({
      items:
        qty <= 0
          ? s.items.filter((x) => x.key !== key)
          : s.items.map((x) => (x.key === key ? { ...x, qty } : x)),
    })),
  applyCoupon: (c) => set({ coupon: c }),
  clearCoupon: () => set({ coupon: null }),
  clear: () => set({ items: [], coupon: null }),
}));

export const useCartCount = () => useCart((s) => s.items.reduce((a, i) => a + i.qty, 0));

// ——— User / session ———

interface UserState {
  user: { name: string; phone: string } | null;
  isGold: boolean;
  goldSince?: string;
  addresses: Address[];
  defaultAddressId: string;
  wishlist: string[];
  verifyOtp: (phone: string) => void;
  logout: () => void;
  joinGold: () => void;
  addAddress: (a: Omit<Address, 'id'>) => string;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  toggleWishlist: (productId: string) => void;
}

export const useUser = create<UserState>((set) => ({
  user: null,
  isGold: false,
  goldSince: undefined,
  addresses: SEED_ADDRESSES,
  defaultAddressId: SEED_ADDRESSES[0].id,
  wishlist: ['e3', 's1'],
  verifyOtp: (phone) => set({ user: { name: 'Aarav', phone } }),
  logout: () => set({ user: null }),
  joinGold: () => set({ isGold: true, goldSince: shortDate(new Date()) + ' 2026' }),
  addAddress: (a) => {
    const id = genId('a');
    set((s) => ({ addresses: [...s.addresses, { ...a, id }] }));
    return id;
  },
  removeAddress: (id) =>
    set((s) => ({
      addresses: s.addresses.filter((x) => x.id !== id),
      defaultAddressId:
        s.defaultAddressId === id ? (s.addresses.find((x) => x.id !== id)?.id ?? '') : s.defaultAddressId,
    })),
  setDefaultAddress: (id) => set({ defaultAddressId: id }),
  toggleWishlist: (productId) =>
    set((s) => ({
      wishlist: s.wishlist.includes(productId)
        ? s.wishlist.filter((x) => x !== productId)
        : [...s.wishlist, productId],
    })),
}));

// ——— Orders ———

interface PlaceOrderInput {
  items: OrderLine[];
  total: number;
  savings: number;
  paymentMethod: Order['paymentMethod'];
  address: Address;
}

interface OrdersState {
  orders: Order[];
  placeOrder: (input: PlaceOrderInput) => string;
  cancelOrder: (id: string) => void;
  requestReturn: (id: string) => void;
}

export const useOrders = create<OrdersState>((set) => ({
  orders: SEED_ORDERS,
  placeOrder: (input) => {
    const id = genId('FO');
    const now = new Date();
    const placedLabel =
      shortDate(now) +
      ', ' +
      now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    const order: Order = {
      id,
      placedAt: now.toISOString(),
      items: input.items,
      total: input.total,
      savings: input.savings,
      paymentMethod: input.paymentMethod,
      status: 'placed',
      timeline: buildTimeline('placed', { placed: placedLabel }),
      eta: 'Arriving by ' + shortDate(addDays(now, 5)),
      address: input.address,
    };
    set((s) => ({ orders: [order, ...s.orders] }));
    return id;
  },
  cancelOrder: (id) =>
    set((s) => ({
      orders: s.orders.map((o) => (o.id === id ? { ...o, status: 'cancelled' as const } : o)),
    })),
  requestReturn: (id) =>
    set((s) => ({
      orders: s.orders.map((o) =>
        o.id === id ? { ...o, status: 'return_requested' as const } : o
      ),
    })),
}));

// ——— Prescriptions ———

interface RxState {
  prescriptions: Prescription[];
  addPrescription: (p: Omit<Prescription, 'id'>) => void;
  removePrescription: (id: string) => void;
}

export const usePrescriptions = create<RxState>((set) => ({
  prescriptions: [
    {
      id: 'p1',
      memberName: 'Aarav Shah',
      relation: 'Self',
      date: '14 May 2026',
      type: 'Single Vision',
      od: { sph: '-1.25', cyl: '-0.50', axis: '180' },
      os: { sph: '-1.00', cyl: '-0.25', axis: '170' },
      pd: '63',
      notes: 'Mild myopia — prefers Blu coating',
    },
    {
      id: 'p2',
      memberName: 'Meera Shah',
      relation: 'Mother',
      date: '02 Mar 2026',
      type: 'Progressive',
      od: { sph: '+1.50', cyl: '-0.75', axis: '90', add: '+2.25' },
      os: { sph: '+1.75', cyl: '-0.50', axis: '85', add: '+2.25' },
      pd: '61',
    },
  ],
  addPrescription: (p) =>
    set((s) => ({ prescriptions: [{ ...p, id: genId('p') }, ...s.prescriptions] })),
  removePrescription: (id) =>
    set((s) => ({ prescriptions: s.prescriptions.filter((x) => x.id !== id) })),
}));

// ——— Home eye test bookings ———

interface BookingState {
  bookings: EyeTestBooking[];
  addBooking: (b: Omit<EyeTestBooking, 'id' | 'status'>) => string;
  cancelBooking: (id: string) => void;
}

export const useBookings = create<BookingState>((set) => ({
  bookings: [],
  addBooking: (b) => {
    const id = genId('ET');
    set((s) => ({ bookings: [{ ...b, id, status: 'upcoming' as const }, ...s.bookings] }));
    return id;
  },
  cancelBooking: (id) =>
    set((s) => ({
      bookings: s.bookings.map((x) => (x.id === id ? { ...x, status: 'cancelled' as const } : x)),
    })),
}));

// ——— Try-on handoff (PDP → Try-On tab) ———

interface TryOnState {
  productId?: string;
  colorId?: string;
  nonce: number;
  select: (productId: string, colorId?: string) => void;
}

export const useTryOn = create<TryOnState>((set) => ({
  productId: undefined,
  colorId: undefined,
  nonce: 0,
  select: (productId, colorId) => set((s) => ({ productId, colorId, nonce: s.nonce + 1 })),
}));
