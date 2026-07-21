import { Category, FaceShape, FrameShape, LensPackage, Product } from '@/types';

export interface CategoryMeta {
  slug: Category;
  label: string;
  blurb: string;
  artShape: FrameShape | 'contacts';
  tint: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { slug: 'eyeglasses', label: 'Eyeglasses', blurb: 'Prescription-ready frames', artShape: 'round', tint: '#E1F5F4' },
  { slug: 'sunglasses', label: 'Sunglasses', blurb: 'UV-400 & polarized', artShape: 'aviator', tint: '#FDF1E2' },
  { slug: 'computer', label: 'Computer Blu', blurb: 'Blocks 95% blue light', artShape: 'square', tint: '#E8ECF7' },
  { slug: 'contacts', label: 'Contact Lenses', blurb: 'Daily, monthly & toric', artShape: 'contacts', tint: '#E6F6EF' },
  { slug: 'kids', label: 'Kids', blurb: 'Flexible & unbreakable', artShape: 'round', tint: '#FEECEA' },
];

export const BRANDS = [
  'Friends Originals',
  'AeroLite',
  'Marlowe',
  'Otto & Fern',
  'BluShield',
  'ClearDrop',
  'LittleOwl',
];

const EYE_SIZES = [
  { label: 'S', note: '48 mm' },
  { label: 'M', note: '50 mm' },
  { label: 'L', note: '52 mm' },
];

export const PRODUCTS: Product[] = [
  // ——— Eyeglasses ———
  {
    id: 'e1', name: 'Nova Round', brand: 'Friends Originals', category: 'eyeglasses', shape: 'round',
    price: 1299, mrp: 2199, rating: 4.6, ratingCount: 1240,
    colors: [
      { id: 'black', name: 'Matte Black', frameColor: '#23272E' },
      { id: 'tortoise', name: 'Tortoise', frameColor: '#8B5A2B' },
      { id: 'crystal', name: 'Crystal Grey', frameColor: '#AEB8C4' },
    ],
    sizes: EYE_SIZES, tags: ['Bestseller', 'Lightweight'],
    description: 'A featherlight TR-90 round frame with slim temples and adjustable acetate tips. Everyday comfort for long wear.',
    recommendedFor: ['heart', 'square', 'diamond'],
  },
  {
    id: 'e2', name: 'Featherframe Square', brand: 'AeroLite', category: 'eyeglasses', shape: 'square',
    price: 1999, mrp: 2999, rating: 4.7, ratingCount: 860,
    colors: [
      { id: 'navy', name: 'Midnight Navy', frameColor: '#1E3A8A' },
      { id: 'gunmetal', name: 'Gunmetal', frameColor: '#4B5563' },
      { id: 'wine', name: 'Vintage Wine', frameColor: '#7C2D3E' },
    ],
    sizes: EYE_SIZES, tags: ['Flexible hinge'],
    description: 'Aerospace-grade ultem square frame at just 9 grams, with 180° flex hinges that survive everyday accidents.',
    recommendedFor: ['round', 'oval'],
  },
  {
    id: 'e3', name: 'Brookline Clubmaster', brand: 'Marlowe', category: 'eyeglasses', shape: 'clubmaster',
    price: 2499, mrp: 3499, rating: 4.8, ratingCount: 431,
    colors: [
      { id: 'blackgold', name: 'Black · Gold', frameColor: '#111827' },
      { id: 'tortoise', name: 'Classic Tortoise', frameColor: '#92400E' },
    ],
    sizes: EYE_SIZES, tags: ['Premium acetate'],
    description: 'A retro browline in hand-polished acetate with gold-tone rims. The interview-to-dinner frame.',
    recommendedFor: ['oval', 'diamond'],
  },
  {
    id: 'e4', name: 'Willow Cat-Eye', brand: 'Otto & Fern', category: 'eyeglasses', shape: 'cateye',
    price: 1799, mrp: 2799, rating: 4.5, ratingCount: 978,
    colors: [
      { id: 'blush', name: 'Blush Rose', frameColor: '#C26D82' },
      { id: 'emerald', name: 'Deep Emerald', frameColor: '#0E5F4C' },
      { id: 'black', name: 'Noir', frameColor: '#1F2430' },
    ],
    sizes: EYE_SIZES, tags: ['Trending'],
    description: 'A softly upswept cat-eye that lifts the cheekbones, in translucent bio-acetate colourways.',
    recommendedFor: ['round', 'diamond', 'oval'],
  },
  {
    id: 'e5', name: 'Metro Hex', brand: 'Friends Originals', category: 'eyeglasses', shape: 'hexagon',
    price: 1499, mrp: 2499, rating: 4.4, ratingCount: 510,
    colors: [
      { id: 'gold', name: 'Antique Gold', frameColor: '#B08D2E' },
      { id: 'silver', name: 'Brushed Silver', frameColor: '#97A2AE' },
      { id: 'black', name: 'Matte Black', frameColor: '#23272E' },
    ],
    sizes: EYE_SIZES, tags: ['Thin metal'],
    description: 'Geometric hexagonal rims in thin stainless steel with silicone nose pads — barely-there feel, statement look.',
    recommendedFor: ['oval', 'round'],
  },
  {
    id: 'e6', name: 'Slim Oval', brand: 'AeroLite', category: 'eyeglasses', shape: 'oval',
    price: 999, mrp: 1699, rating: 4.3, ratingCount: 1502,
    colors: [
      { id: 'steel', name: 'Steel Blue', frameColor: '#3E5C76' },
      { id: 'brown', name: 'Walnut Brown', frameColor: '#6B4423' },
      { id: 'black', name: 'Jet Black', frameColor: '#111827' },
    ],
    sizes: EYE_SIZES, tags: ['Value pick'],
    description: 'The classic slim oval that disappears on your face. Our most affordable everyday frame.',
    recommendedFor: ['square', 'oblong', 'heart'],
  },
  {
    id: 'e7', name: 'Draper Wayfarer', brand: 'Marlowe', category: 'eyeglasses', shape: 'wayfarer',
    price: 2199, mrp: 3299, rating: 4.6, ratingCount: 689,
    colors: [
      { id: 'black', name: 'Jet Black', frameColor: '#111827' },
      { id: 'tortoise', name: 'Amber Tortoise', frameColor: '#92400E' },
      { id: 'olive', name: 'Olive Fade', frameColor: '#4D5B24' },
    ],
    sizes: EYE_SIZES, tags: ['Iconic'],
    description: 'A confident wayfarer silhouette with keyhole bridge, cut from Italian acetate blocks.',
    recommendedFor: ['oval', 'round', 'heart'],
  },
  {
    id: 'e8', name: 'Aria Rimless', brand: 'Otto & Fern', category: 'eyeglasses', shape: 'oval',
    price: 3499, mrp: 4999, rating: 4.7, ratingCount: 220,
    colors: [
      { id: 'titanium', name: 'Titanium', frameColor: '#7D8A97' },
      { id: 'rosegold', name: 'Rose Gold', frameColor: '#C98E7E' },
    ],
    sizes: EYE_SIZES, tags: ['Rimless', 'Titanium'],
    description: 'Screwless rimless construction in pure titanium — 6.8 grams of nearly invisible engineering.',
    recommendedFor: ['oblong', 'diamond', 'square'],
  },

  // ——— Sunglasses ———
  {
    id: 's1', name: 'Skyline Aviator', brand: 'Marlowe', category: 'sunglasses', shape: 'aviator',
    price: 1899, mrp: 2899, rating: 4.6, ratingCount: 742,
    colors: [
      { id: 'goldgreen', name: 'Gold · G15', frameColor: '#B08D2E', lensColor: '#2F4A3B' },
      { id: 'blacksmoke', name: 'Black · Smoke', frameColor: '#1F2430', lensColor: '#33383F' },
      { id: 'copperbrown', name: 'Copper · Brown', frameColor: '#9A5B33', lensColor: '#6B4A2F' },
    ],
    sizes: EYE_SIZES, tags: ['UV-400'],
    description: 'The timeless teardrop aviator with UV-400 lenses and a double bridge in welded metal.',
    recommendedFor: ['heart', 'oval', 'square'],
  },
  {
    id: 's2', name: 'Bay Wayfarer Sun', brand: 'Friends Originals', category: 'sunglasses', shape: 'wayfarer',
    price: 1499, mrp: 2199, rating: 4.5, ratingCount: 1104,
    colors: [
      { id: 'black', name: 'Jet Black', frameColor: '#111827', lensColor: '#33383F' },
      { id: 'tortoise', name: 'Tortoise', frameColor: '#8B5A2B', lensColor: '#6B4A2F' },
    ],
    sizes: EYE_SIZES, tags: ['Bestseller', 'UV-400'],
    description: 'Beach-to-boardroom wayfarers with scratch-resistant UV-400 lenses and spring hinges.',
    recommendedFor: ['round', 'oval'],
  },
  {
    id: 's3', name: 'Riva Cat-Eye Sun', brand: 'Otto & Fern', category: 'sunglasses', shape: 'cateye',
    price: 1999, mrp: 2999, rating: 4.4, ratingCount: 388,
    colors: [
      { id: 'black', name: 'Noir', frameColor: '#1F2430', lensColor: '#33383F' },
      { id: 'coral', name: 'Sunset Coral', frameColor: '#C2410C', lensColor: '#6B4A2F' },
    ],
    sizes: EYE_SIZES, tags: ['Trending'],
    description: 'A dramatic cat-eye sun frame with gradient lenses — vacation energy, everyday wearability.',
    recommendedFor: ['round', 'diamond'],
  },
  {
    id: 's4', name: 'Circuit Round Sun', brand: 'AeroLite', category: 'sunglasses', shape: 'round',
    price: 1299, mrp: 1999, rating: 4.3, ratingCount: 615,
    colors: [
      { id: 'gunmetal', name: 'Gunmetal', frameColor: '#4B5563', lensColor: '#33383F' },
      { id: 'copper', name: 'Copper', frameColor: '#9A5B33', lensColor: '#2B5F8A' },
    ],
    sizes: EYE_SIZES, tags: ['UV-400'],
    description: 'Retro round metal sunnies with mirrored lens options and adjustable nose pads.',
    recommendedFor: ['heart', 'square'],
  },
  {
    id: 's5', name: 'Vista Square Polarized', brand: 'Marlowe', category: 'sunglasses', shape: 'square',
    price: 2499, mrp: 3699, rating: 4.7, ratingCount: 529,
    colors: [
      { id: 'black', name: 'Jet Black', frameColor: '#111827', lensColor: '#33383F' },
      { id: 'navy', name: 'Deep Navy', frameColor: '#1E3A8A', lensColor: '#2B5F8A' },
    ],
    sizes: EYE_SIZES, tags: ['Polarized', 'Driving'],
    description: 'Polarized square sunglasses that kill glare on the road and water. Includes hard case.',
    recommendedFor: ['round', 'oblong'],
  },

  // ——— Computer / Blu ———
  {
    id: 'c1', name: 'Screen Zero Round', brand: 'BluShield', category: 'computer', shape: 'round',
    price: 899, mrp: 1299, rating: 4.5, ratingCount: 2210, isBlu: true,
    colors: [
      { id: 'black', name: 'Matte Black', frameColor: '#23272E' },
      { id: 'clear', name: 'Crystal Clear', frameColor: '#B9C6D2' },
    ],
    sizes: EYE_SIZES, tags: ['Zero power', 'Blu'],
    description: 'Zero-power Blu lenses block up to 95% of harmful blue light from screens. Round TR-90 frame.',
    recommendedFor: ['oval', 'heart'],
  },
  {
    id: 'c2', name: 'Focus Square', brand: 'BluShield', category: 'computer', shape: 'square',
    price: 999, mrp: 1499, rating: 4.6, ratingCount: 1834, isBlu: true,
    colors: [
      { id: 'navy', name: 'Navy', frameColor: '#1E3A8A' },
      { id: 'black', name: 'Matte Black', frameColor: '#23272E' },
    ],
    sizes: EYE_SIZES, tags: ['Zero power', 'Blu'],
    description: 'Deep-focus square frame with Blu coating for marathon work sessions. Anti-glare, anti-smudge.',
    recommendedFor: ['round', 'oval'],
  },
  {
    id: 'c3', name: 'NightShift Wayfarer', brand: 'BluShield', category: 'computer', shape: 'wayfarer',
    price: 1199, mrp: 1799, rating: 4.4, ratingCount: 902, isBlu: true,
    colors: [
      { id: 'black', name: 'Black · Amber', frameColor: '#111827', lensColor: '#D97706' },
    ],
    sizes: EYE_SIZES, tags: ['Amber tint', 'Blu'],
    description: 'Amber-tinted Blu lenses tuned for late-night screens — softer light, easier wind-down.',
    recommendedFor: ['oval', 'heart'],
  },
  {
    id: 'c4', name: 'Meeting-Ready Hex', brand: 'Friends Originals', category: 'computer', shape: 'hexagon',
    price: 1099, mrp: 1599, rating: 4.3, ratingCount: 641, isBlu: true,
    colors: [
      { id: 'gold', name: 'Antique Gold', frameColor: '#B08D2E' },
      { id: 'silver', name: 'Brushed Silver', frameColor: '#97A2AE' },
    ],
    sizes: EYE_SIZES, tags: ['Blu'],
    description: 'Camera-friendly thin metal hex frame with Blu lenses — look sharp on every video call.',
    recommendedFor: ['round', 'oval'],
  },

  // ——— Contact lenses ———
  {
    id: 'l1', name: 'Daily Comfort 30', brand: 'ClearDrop', category: 'contacts', shape: 'round',
    price: 699, mrp: 899, rating: 4.6, ratingCount: 3120,
    colors: [{ id: 'clear', name: 'Clear', frameColor: '#7FC4D6' }],
    sizes: [{ label: '1 box', note: '30 lenses' }], tags: ['Daily disposable'],
    description: 'Daily disposable lenses with 58% water content and UV filter. One box = 30 lenses.',
    recommendedFor: [],
  },
  {
    id: 'l2', name: 'Monthly Aqua 6', brand: 'ClearDrop', category: 'contacts', shape: 'round',
    price: 899, mrp: 1199, rating: 4.5, ratingCount: 1786,
    colors: [{ id: 'clear', name: 'Clear', frameColor: '#7FC4D6' }],
    sizes: [{ label: '1 box', note: '6 lenses' }], tags: ['Monthly'],
    description: 'Silicone-hydrogel monthly lenses with high oxygen flow for all-day comfort.',
    recommendedFor: [],
  },
  {
    id: 'l3', name: 'Toric Astig 30', brand: 'ClearDrop', category: 'contacts', shape: 'round',
    price: 1299, mrp: 1699, rating: 4.4, ratingCount: 655,
    colors: [{ id: 'clear', name: 'Clear', frameColor: '#7FC4D6' }],
    sizes: [{ label: '1 box', note: '30 lenses' }], tags: ['For astigmatism'],
    description: 'Daily toric lenses engineered to stay stable on-axis for crisp astigmatism correction.',
    recommendedFor: [],
  },

  // ——— Kids ———
  {
    id: 'k1', name: 'Play Flex Round', brand: 'LittleOwl', category: 'kids', shape: 'round',
    price: 799, mrp: 1299, rating: 4.8, ratingCount: 458,
    colors: [
      { id: 'sky', name: 'Sky Blue', frameColor: '#0284C7' },
      { id: 'bubblegum', name: 'Bubblegum', frameColor: '#DB2777' },
    ],
    sizes: [{ label: 'Kids', note: '44 mm' }], tags: ['Unbreakable', 'Ages 4–9'],
    description: 'Twist-proof, snap-proof flexible frame for kids aged 4–9, with soft hypoallergenic temples.',
    recommendedFor: [],
  },
  {
    id: 'k2', name: 'Scout Square', brand: 'LittleOwl', category: 'kids', shape: 'square',
    price: 899, mrp: 1399, rating: 4.7, ratingCount: 312,
    colors: [
      { id: 'lime', name: 'Lime Pop', frameColor: '#65A30D' },
      { id: 'tangerine', name: 'Tangerine', frameColor: '#EA580C' },
    ],
    sizes: [{ label: 'Kids', note: '46 mm' }], tags: ['Unbreakable', 'Ages 8–13'],
    description: 'A tough square frame for school and sport, ages 8–13. Includes a break-proof case.',
    recommendedFor: [],
  },
];

// ——— Lens packages ———

const EYE_LENSES: LensPackage[] = [
  { id: 'frame-only', name: 'Frame Only', price: 0, description: 'Fit your own lenses later' },
  { id: 'zero-blu', name: 'Zero Power Blu', price: 500, blu: true, description: 'No power · blocks up to 95% blue light' },
  { id: 'sv', name: 'Single Vision', price: 700, description: 'Anti-glare, scratch-resistant power lenses' },
  { id: 'sv-blu', name: 'Single Vision Blu', price: 1200, blu: true, description: 'Power lenses + 95% blue-light block' },
  { id: 'prog', name: 'Progressive', price: 2500, description: 'Near + far correction in one seamless lens' },
];

const SUN_LENSES: LensPackage[] = [
  { id: 'frame-only', name: 'Standard Tinted', price: 0, description: 'UV-400 tinted lenses included' },
  { id: 'power-sun', name: 'Power Sunglasses', price: 1500, description: 'Your prescription in tinted UV-400 lenses' },
];

const COMPUTER_LENSES: LensPackage[] = [
  { id: 'zero-blu-inc', name: 'Zero Power Blu', price: 0, blu: true, description: 'Included · blocks up to 95% blue light' },
  { id: 'sv-blu', name: 'Single Vision Blu', price: 1200, blu: true, description: 'Your power + 95% blue-light block' },
];

export function lensOptionsFor(p: Product): LensPackage[] {
  switch (p.category) {
    case 'eyeglasses':
    case 'kids':
      return EYE_LENSES;
    case 'sunglasses':
      return SUN_LENSES;
    case 'computer':
      return COMPUTER_LENSES;
    default:
      return [];
  }
}

export function defaultLensFor(p: Product): string | undefined {
  switch (p.category) {
    case 'eyeglasses':
      return 'sv';
    case 'kids':
      return 'sv';
    case 'computer':
      return 'zero-blu-inc';
    case 'sunglasses':
      return 'frame-only';
    default:
      return undefined;
  }
}

/** Lens ids that require a prescription. */
export const POWERED_LENS_IDS = ['sv', 'sv-blu', 'prog', 'power-sun'];

// ——— Queries ———

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const productsByCategory = (slug: string) =>
  slug === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === slug);

export const searchProducts = (q: string) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(s) ||
      p.brand.toLowerCase().includes(s) ||
      p.category.includes(s) ||
      (p.tags ?? []).some((t) => t.toLowerCase().includes(s))
  );
};

export const similarTo = (p: Product) =>
  PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 6);

export const recommendedProducts = (face: FaceShape) =>
  PRODUCTS.filter((p) => p.recommendedFor.includes(face));

export const tryOnProducts = () => PRODUCTS.filter((p) => p.category !== 'contacts');

export const categoryMeta = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
