import { Address, Coupon, FaceShape, FrameShape, Review } from '@/types';

export const COUPONS: Coupon[] = [
  { code: 'WELCOME200', label: '₹200 off your first order', kind: 'flat', value: 200, minOrder: 999 },
  { code: 'FRIENDS15', label: '15% off up to ₹750', kind: 'percent', value: 15, maxOff: 750, minOrder: 1999 },
  { code: 'BLU100', label: '₹100 off Blu orders', kind: 'flat', value: 100, minOrder: 799 },
];

export const CITIES = ['Bengaluru', 'Delhi NCR', 'Mumbai', 'Hyderabad', 'Pune', 'Chennai'];

export const SLOTS = ['09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];

export const EYE_TEST_FEE = 120;

export const EYE_TEST_STEPS = [
  { title: 'Book a slot', text: 'Pick your city, address and a time that suits you.' },
  { title: 'Certified optician visits', text: 'A trained optician arrives with digital eye-test equipment.' },
  { title: '12-step eye test', text: 'Complete refraction test at home in about 20 minutes.' },
  { title: 'Try 100+ frames', text: 'Try a curated trunk of 100+ frames at your doorstep.' },
  { title: 'Order & relax', text: 'Your glasses are made and delivered in 3–5 days.' },
];

export const SEED_ADDRESSES: Address[] = [
  {
    id: 'a1', label: 'Home', name: 'Aarav Shah', phone: '98450 12345',
    line1: '12, Lake View Residency', line2: 'HSR Layout, Sector 2',
    city: 'Bengaluru', state: 'Karnataka', pincode: '560102',
  },
  {
    id: 'a2', label: 'Office', name: 'Aarav Shah', phone: '98450 12345',
    line1: 'WeWork Galaxy, 43 Residency Road', line2: 'MG Road',
    city: 'Bengaluru', state: 'Karnataka', pincode: '560025',
  },
];

export interface FaceShapeInfo {
  shape: FaceShape;
  title: string;
  blurb: string;
  styles: FrameShape[];
  avoid: string;
}

export const FACE_SHAPES: FaceShapeInfo[] = [
  {
    shape: 'oval', title: 'Oval',
    blurb: 'Balanced length and width with softly rounded jaw — the most versatile face shape. Almost every frame works.',
    styles: ['square', 'wayfarer', 'aviator', 'clubmaster'],
    avoid: 'Frames wider than your cheekbones can overwhelm balanced features.',
  },
  {
    shape: 'round', title: 'Round',
    blurb: 'Full cheeks and equal width-to-length. Angular frames add definition and make the face appear longer.',
    styles: ['square', 'wayfarer', 'hexagon', 'clubmaster'],
    avoid: 'Small round frames echo the face’s curves and reduce contrast.',
  },
  {
    shape: 'square', title: 'Square',
    blurb: 'Strong jawline and broad forehead. Curved frames soften angles beautifully.',
    styles: ['round', 'oval', 'aviator', 'cateye'],
    avoid: 'Boxy frames with hard corners can make the jaw look heavier.',
  },
  {
    shape: 'heart', title: 'Heart',
    blurb: 'Wider forehead tapering to a delicate chin. Bottom-balanced and rimless styles restore proportion.',
    styles: ['round', 'oval', 'aviator', 'wayfarer'],
    avoid: 'Top-heavy or embellished brows add width where you least need it.',
  },
  {
    shape: 'diamond', title: 'Diamond',
    blurb: 'High, dramatic cheekbones with a narrower forehead and chin. Frames with detailing at the brow flatter most.',
    styles: ['cateye', 'oval', 'clubmaster', 'hexagon'],
    avoid: 'Narrow frames can make cheekbones look disproportionately wide.',
  },
  {
    shape: 'oblong', title: 'Oblong',
    blurb: 'Longer than wide with a straight cheek line. Deep, oversized frames visually shorten the face.',
    styles: ['square', 'wayfarer', 'oval', 'aviator'],
    avoid: 'Small, narrow lenses accentuate face length.',
  },
];

export const faceShapeInfo = (shape: FaceShape) =>
  FACE_SHAPES.find((f) => f.shape === shape) ?? FACE_SHAPES[0];

export const SCAN_MESSAGES = [
  'Detecting facial landmarks…',
  'Measuring face width & jawline…',
  'Estimating pupillary distance…',
  'Matching frame styles…',
];

export const GOLD_PRICE = 600;

export const GOLD_BENEFITS = [
  { icon: 'gift-outline', title: 'Buy 1 Get 1 Free', text: 'On frames, every order, all year long' },
  { icon: 'wallet-outline', title: '5% cashback', text: 'Credited to your wallet on every order' },
  { icon: 'home-outline', title: 'Free home eye tests', text: 'Worth ₹120 per visit, unlimited' },
  { icon: 'construct-outline', title: 'Free lifetime servicing', text: 'Adjustments, deep-cleaning & minor repairs' },
  { icon: 'flash-outline', title: 'Priority support & delivery', text: 'Front of every queue, always' },
] as const;

export const FAQS = [
  {
    q: 'How do returns work?',
    a: 'Every order has a 14-day no-questions return window from the day of delivery. Tap Return on the order screen and we arrange a free doorstep pickup. Refunds reach the source account in 3–5 working days.',
  },
  {
    q: 'Is Cash on Delivery available?',
    a: 'Yes — COD is available on orders up to ₹5,000 with a small ₹49 convenience fee, shown upfront at checkout.',
  },
  {
    q: 'What are Blu lenses?',
    a: 'Blu lenses block up to 95% of the harmful blue light emitted by phone, laptop and TV screens, reducing eye strain during long screen sessions. Available with zero power or your prescription.',
  },
  {
    q: 'Can I get sunglasses in my power?',
    a: 'Yes. Choose “Power Sunglasses” in the lens options on any sunglasses product and attach your prescription at (or after) checkout.',
  },
  {
    q: 'Which cities have the home eye test?',
    a: 'Bengaluru, Delhi NCR, Mumbai, Hyderabad, Pune and Chennai — expanding soon. The optician brings digital test equipment and 100+ frames to try.',
  },
  {
    q: 'Do frames come with a warranty?',
    a: 'All frames carry a 1-year manufacturing warranty. Gold members also get free lifetime servicing.',
  },
];

export const REVIEWS: Review[] = [
  { user: 'Priya N.', rating: 5, title: 'Perfect fit', text: 'The size guide was spot on and the frame feels premium. Got Blu lenses — eyes feel much less tired.', date: '12 Jun 2026' },
  { user: 'Rohit K.', rating: 4, title: 'Great value', text: 'Solid build for the price. Delivery took 4 days with live tracking the whole way.', date: '28 May 2026' },
  { user: 'Sneha M.', rating: 5, title: 'Try-on nailed it', text: 'Picked this after the virtual try-on and it looks exactly right on my face. Zero regrets.', date: '17 May 2026' },
  { user: 'Imran S.', rating: 4, title: 'Comfortable all day', text: 'Wearing 10+ hours daily. Nose pads are soft and it never pinches.', date: '02 May 2026' },
  { user: 'Kavya R.', rating: 5, title: 'Compliments non-stop', text: 'The colour is even better in person. Home eye test made the whole thing effortless.', date: '19 Apr 2026' },
  { user: 'Dev P.', rating: 4, title: 'Good lenses', text: 'Anti-glare coating is noticeably better than my last pair from elsewhere.', date: '05 Apr 2026' },
];

export interface HomeBanner {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  route: string;
  gradient: [string, string];
  icon: string;
}

export const HOME_BANNERS: HomeBanner[] = [
  {
    id: 'blu',
    title: 'Blu lenses from ₹500',
    subtitle: 'Block up to 95% of harmful screen light',
    cta: 'Shop Computer Glasses',
    route: '/category/computer',
    gradient: ['#12224D', '#2A4BC7'],
    icon: 'laptop-outline',
  },
  {
    id: 'gold',
    title: 'Gold Membership',
    subtitle: 'Buy 1 Get 1 Free + free home eye tests',
    cta: 'Join for ₹600/yr',
    route: '/gold',
    gradient: ['#8F6A20', '#C89B3C'],
    icon: 'medal-outline',
  },
  {
    id: 'home-test',
    title: 'Eye test at home',
    subtitle: 'Certified optician + 100 frames at your door',
    cta: 'Book a visit',
    route: '/home-eye-test',
    gradient: ['#0B807D', '#0FA7A3'],
    icon: 'home-outline',
  },
];
