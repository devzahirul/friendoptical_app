export type Category = 'eyeglasses' | 'sunglasses' | 'computer' | 'contacts' | 'kids';

export type FrameShape =
  | 'round'
  | 'square'
  | 'wayfarer'
  | 'cateye'
  | 'aviator'
  | 'hexagon'
  | 'clubmaster'
  | 'oval';

export type FaceShape = 'oval' | 'round' | 'square' | 'heart' | 'diamond' | 'oblong';

export interface ColorVariant {
  id: string;
  name: string;
  frameColor: string;
  lensColor?: string;
}

export interface SizeOption {
  label: string;
  note?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  shape: FrameShape;
  price: number;
  mrp: number;
  rating: number;
  ratingCount: number;
  colors: ColorVariant[];
  sizes: SizeOption[];
  tags?: string[];
  isBlu?: boolean;
  description: string;
  recommendedFor: FaceShape[];
}

export interface LensPackage {
  id: string;
  name: string;
  price: number;
  blu?: boolean;
  description: string;
}

export interface CartItem {
  key: string;
  productId: string;
  colorId: string;
  sizeLabel: string;
  lensId?: string;
  qty: number;
}

export interface RxEye {
  sph: string;
  cyl: string;
  axis: string;
  add?: string;
}

export interface Prescription {
  id: string;
  memberName: string;
  relation: string;
  date: string;
  type: 'Single Vision' | 'Bifocal' | 'Progressive';
  od: RxEye;
  os: RxEye;
  pd?: string;
  notes?: string;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'lab'
  | 'shipped'
  | 'out'
  | 'delivered'
  | 'cancelled'
  | 'return_requested';

export interface OrderLine {
  productId: string;
  colorId: string;
  sizeLabel: string;
  lensName?: string;
  qty: number;
  unitPrice: number;
}

export interface TimelineStep {
  key: string;
  label: string;
  at?: string;
  done: boolean;
}

export interface Order {
  id: string;
  placedAt: string;
  items: OrderLine[];
  total: number;
  savings: number;
  paymentMethod: 'UPI' | 'Card' | 'COD';
  status: OrderStatus;
  timeline: TimelineStep[];
  eta?: string;
  courier?: string;
  awb?: string;
  address: Address;
}

export interface EyeTestBooking {
  id: string;
  city: string;
  address: Address;
  date: string;
  slot: string;
  fee: number;
  status: 'upcoming' | 'cancelled' | 'done';
}

export interface Coupon {
  code: string;
  label: string;
  kind: 'flat' | 'percent';
  value: number;
  minOrder?: number;
  maxOff?: number;
}

export interface Review {
  user: string;
  rating: number;
  title: string;
  text: string;
  date: string;
}
