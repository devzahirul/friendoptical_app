# Friends Optical — Product & Technical Specification

| | |
|---|---|
| **Document** | Product + Engineering Specification |
| **Version** | 0.1 (Phase 0 — UI foundation with mock data) |
| **Date** | 21 Jul 2026 |
| **Owner** | Engineering (Mobile) |
| **Status** | Approved for Phase 0 build |
| **Platforms** | iOS 16+, Android 8+ (React Native / Expo), Web (secondary, via react-native-web) |

---

## 1. Product overview

**Friends Optical** is a mobile-first eyewear commerce platform for the Indian market, modelled on the LensKart category leader playbook: make buying prescription eyewear as easy as buying a t-shirt, and remove the two biggest blockers — *"will it suit my face?"* (solved with 3D virtual try-on + AI face analysis) and *"I don't have a current prescription"* (solved with at-home eye tests and in-app prescription management).

### 1.1 Goals

1. **Reduce purchase anxiety** — every frame can be tried on virtually before buying; AI recommends frames for the shopper's face shape.
2. **Own the prescription lifecycle** — store, organise and reuse prescriptions for the whole family; book a home eye test in 6 metros.
3. **Drive repeat purchase & LTV** — Gold membership (BOGO, cashback, free servicing) converts one-time buyers into subscribers.
4. **Zero-friction fulfilment** — COD, live order tracking, 14-day no-questions returns.

### 1.2 North-star & guardrail metrics

| Metric | Target (12 mo post-launch) |
|---|---|
| Try-on → add-to-cart conversion | ≥ 18% |
| Checkout completion (started → paid) | ≥ 62% |
| Gold attach rate on orders ≥ ₹2,000 | ≥ 25% |
| Return rate (fit/style reasons) | ≤ 7% |
| Crash-free sessions | ≥ 99.8% |
| Cold start (p90, mid-tier Android) | ≤ 2.5 s |

### 1.3 Target users / personas

| Persona | Snapshot | Primary jobs |
|---|---|---|
| **Aarav, 27, IT professional** | 8h/day on screens, mild myopia | Computer/Blu glasses, quick reorder, UPI |
| **Meera, 52, homemaker** | Progressive lenses, low tech comfort | Home eye test, COD, family prescriptions managed by son |
| **Riya, 21, student** | Style-first, budget-capped | Virtual try-on, face-shape recs, sunglasses, offers |
| **Rajan, 38, parent** | Buying for a 9-year-old | Kids' flexible frames, warranty, easy returns |

---

## 2. Scope & phasing

| Phase | Scope | Status |
|---|---|---|
| **P0 (this delivery)** | Full UI/UX in React Native with mock data: all screens, navigation, design system, cart/checkout/order flows working against in-memory stores. Try-on runs in "studio preview" mode (illustrated face + parametric frame art). | ✅ Built |
| **P1** | Backend (catalog, auth OTP, cart, orders), Razorpay payments, real product imagery/CDN, persistence (AsyncStorage + server), push notifications | Planned |
| **P2** | Live AR try-on (camera + face tracking + 3D frame assets), on-device face-shape analysis | Planned |
| **P3** | Home eye test ops (optician dispatch, slot inventory service), Gold billing/renewals, referral program | Planned |
| **P4** | Contact-lens subscriptions, store locator/omnichannel, i18n (hi, ta, te, bn) | Planned |

**Explicit non-goals for P0:** real payments, real camera AR, server sync, analytics wiring. Every P0 mock is placed behind the same interface the production implementation will use (see §9, §10).

---

## 3. Feature specifications

Each feature lists user stories, acceptance criteria (AC) for the P0 UI, and production notes for later phases.

### F1 — 3D Virtual Try-On

Try frames on your face before buying.

**Stories**
- As a shopper I can open Try-On from the tab bar, a product page, or the home screen.
- I can flip through frames in a carousel and see them rendered on a face instantly.
- I can adjust fit (size, vertical position), switch frame colours, and add the current frame to cart without leaving the screen.

**P0 AC**
- [x] Try-On tab renders an illustrated "studio model" face with the selected frame overlaid at the eye line.
- [x] Frame carousel shows every try-on-eligible product (everything except contact lenses); tapping swaps the overlay in < 100 ms.
- [x] Size (−/+) and vertical-position nudge controls adjust the overlay; colour chips swap variant colours.
- [x] Model face is customisable (6 face shapes × 3 skin tones) so users see frames on a face like theirs.
- [x] "Add to cart" adds the exact frame/colour and confirms with a toast; price shown live.
- [x] Entering from a product page pre-selects that product & colour.
- [x] A banner honestly labels this as *Studio Preview — live camera AR ships in v2*.

**Production notes (P2)** — see §10.1 for the AR architecture decision (react-native-vision-camera + MediaPipe FaceLandmarker vs DeepAR SDK), 3D asset pipeline (GLB + Draco, per-SKU fitting metadata: lens center offset, temple length), and PD-based scale calibration.

### F2 — AI-powered face analysis

Selfie → face shape → frame recommendations.

**Stories**
- As a shopper unsure what suits me, I take a quick scan and get my face shape, measurements, and "shop these styles" guidance.

**P0 AC**
- [x] Entry card on Home; dedicated screen with 3 states: intro → scanning (animated, ~3 s with progress messages) → results.
- [x] Results show: detected face shape with illustration, confidence %, mock measurements (face width, PD, symmetry), *why these styles work* copy, recommended frame-shape chips, and a product rail filtered to `recommendedFor` matches.
- [x] "Shop recommended" deep-links to the listing pre-filtered by face shape; "Scan again" re-runs.
- [x] Clear disclosure that P0 analysis is simulated.

**Production notes (P2)** — on-device landmark extraction (MediaPipe FaceLandmarker, 478 pts) → geometric ratios (face length/width, jaw angle, forehead/cheekbone ratio) → rules or small classifier for {oval, round, square, heart, diamond, oblong}. Selfie never leaves the device by default (DPDP-friendly); opt-in upload only for support cases.

### F3 — Home eye test & frame try-on (India)

A certified optician visits home with test equipment and 100+ frames.

**P0 AC**
- [x] Landing explains the service (steps timeline: book → optician visits → 12-step eye test → try 100+ frames → order at home).
- [x] Booking wizard: city (6 metros) → address (saved list or add new) → date (next 7 days) → time slot → review & confirm.
- [x] Price ₹120, **free for Gold members** (auto-applied, shown in the summary).
- [x] Confirmation issues a booking ID; bookings appear in Account and on the service screen; cancellable.

**Production notes (P3)** — slot-inventory microservice keyed by pincode polygon + optician roster; day-of tracking (optician en-route state); test results write back into Prescription Management (F5) automatically.

### F4 — Blu lenses (blue-light blocking)

**P0 AC**
- [x] Lens-package picker on every eyeglass PDP includes Blu options (Zero-Power Blu, Single-Vision Blu) with "blocks up to 95% of harmful blue light" messaging.
- [x] Dedicated "Computer Glasses" category of zero-power Blu frames; Blu products carry a `BLU` badge and a home-screen banner.
- [x] Chosen lens package is priced into the cart line and named on cart/checkout/order screens.

**Production notes** — lens catalog served with index/coating attributes; anti-fake messaging (authenticity card in box).

### F5 — Prescription management

**P0 AC**
- [x] List of saved prescriptions per family member (relation-tagged), with full Rx grid (SPH/CYL/Axis/Add for OD & OS), PD, type (single vision / bifacal / progressive), date, notes.
- [x] Add-prescription form with numeric keypads, member picker, validation on required fields.
- [x] Delete with confirmation. Data seeded with 2 sample family members.
- [x] Checkout offers "attach a saved prescription / share later" when the cart contains powered lenses.

**Production notes (P1)** — prescriptions are sensitive personal data under India's DPDP Act: encrypted at rest, never in analytics payloads, export/delete on request (§12.3). OCR upload of paper Rx in P2.

### F6 — Gold membership

**P0 AC**
- [x] Gold tab: benefits (Buy-1-Get-1 on frames, 5% cashback as wallet credit, free home eye test, free lifetime servicing, priority support), price ₹600/yr, join CTA.
- [x] Joining flips membership state app-wide instantly: BOGO auto-applies in cart (cheapest eligible frame free when ≥ 2 frames), eye-test fee waived, Gold badge on Account.
- [x] Member view shows membership card, validity, and running savings.

**Production notes (P3)** — membership as a server-side entitlement with renewal via UPI autopay/cards; savings ledger service; BOGO eligibility rules configurable via remote config.

### F7 — Catalog & discovery

**P0 AC**
- [x] Categories: Eyeglasses, Sunglasses, Computer (Blu), Contact Lenses, Kids. 22 seeded SKUs across 6 house brands, each with colour variants, sizes, MRP/price, ratings.
- [x] Home: banner carousel (offers), category shortcuts, try-on spotlight, face-scan card, trending rail, trust badges.
- [x] Shop tab: live search (name/brand/category), category grid, brand chips.
- [x] Listing screen: frame-shape filter chips, sort (popularity / price ↑ / price ↓ / rating), wishlist hearts, item count.
- [x] PDP: colour variants, size selector (mm), lens-package picker, pincode delivery-ETA check, highlights (material/warranty/returns), reviews, similar products, sticky add-to-cart bar with live total, Try-On shortcut.
- [x] Wishlist persisted in app state, viewable from Account.

### F8 — Cart, checkout & convenient ordering

**P0 AC**
- [x] Cart: line items (frame + lens breakdown), qty stepper, remove, coupon codes (`WELCOME200`, `FRIENDS15`, `BLU100`), Gold BOGO line, itemised price summary (subtotal, discounts, delivery — free ≥ ₹999, total, "you save").
- [x] Checkout: saved-address selection + inline add, optional prescription attach, payment methods **UPI / Card / Cash on Delivery** (COD carries ₹49 fee, shown transparently), final summary, Place Order.
- [x] Order success screen with order ID → jump to live tracking.

**Production notes (P1)** — Razorpay (UPI intent flow + cards + netbanking), server-side cart validation & repricing, address verification (pincode serviceability), fraud rules for COD (limit ₹5,000, OTP confirm).

### F9 — Order tracking & returns

**P0 AC**
- [x] Orders list with status badges; seeded with an in-transit and a delivered order; newly placed orders appear immediately.
- [x] Order detail: 6-step timeline (Placed → Confirmed → Lenses fitted → Shipped → Out for delivery → Delivered) with timestamps, courier + AWB, ETA, items, address, payment summary.
- [x] Contextual actions: cancel (pre-ship), return/exchange (within 14 days of delivery) — both with confirmation and immediate status feedback.

**Production notes (P1)** — courier webhooks (Delhivery/BlueDart) → order-state machine; push notification on every transition; NDR (non-delivery report) re-attempt flow.

### F10 — Auth & account

**P0 AC**
- [x] Phone + OTP login (mock: any 4-digit OTP; hint shown), logout.
- [x] Account hub: profile, Gold status, shortcuts (Orders, Prescriptions, Wishlist, Bookings), Addresses CRUD, Help/FAQ (accordion + contact + policies).

**Production notes (P1)** — OTP via MSG91/Twilio, JWT access+refresh, device binding, rate limits, account deletion (DPDP).

---

## 4. Information architecture

```
Root Stack (expo-router)
├── (tabs)
│   ├── Home            /
│   ├── Shop            /shop           (search + categories + brands)
│   ├── Try-On          /tryon          (center, elevated tab)
│   ├── Gold            /gold
│   └── Account         /account
├── Listing             /category/[slug]?rec=&brand=
├── Product             /product/[id]
├── Cart                /cart
├── Checkout            /checkout
├── Order success       /order-success?id=
├── Orders              /orders  ·  /orders/[id]
├── Prescriptions       /prescriptions  ·  /prescriptions/new
├── Face analysis       /face-analysis
├── Home eye test       /home-eye-test
├── Addresses           /addresses
├── Wishlist            /wishlist
├── Help                /help
└── Auth                /login  ·  /otp?phone=
```

Cart is reachable from a badge button in every commerce surface header.

## 5. Screen inventory

| # | Screen | Route | Key states |
|---|---|---|---|
| 1 | Home | `/` | default |
| 2 | Shop / search | `/shop` | browse, searching, no-results |
| 3 | Virtual Try-On | `/tryon` | default, product pre-selected |
| 4 | Gold | `/gold` | non-member, member |
| 5 | Account | `/account` | logged-out, logged-in, gold |
| 6 | Listing | `/category/[slug]` | filters, sort, rec-mode (face shape), empty |
| 7 | Product detail | `/product/[id]` | variant/size/lens selection, added-to-cart |
| 8 | Cart | `/cart` | empty, items, coupon applied/invalid, BOGO active |
| 9 | Checkout | `/checkout` | address add, payment select, COD fee |
| 10 | Order success | `/order-success` | — |
| 11 | Orders | `/orders` | empty, list |
| 12 | Order detail | `/orders/[id]` | each timeline stage, cancelled, return requested |
| 13 | Prescriptions | `/prescriptions` | empty, list |
| 14 | New prescription | `/prescriptions/new` | validation errors |
| 15 | Face analysis | `/face-analysis` | intro, scanning, results |
| 16 | Home eye test | `/home-eye-test` | booking wizard, confirmed, existing booking |
| 17 | Addresses | `/addresses` | list, add form, empty |
| 18 | Wishlist | `/wishlist` | empty, grid |
| 19 | Help | `/help` | FAQ expand/collapse |
| 20 | Login / OTP | `/login`, `/otp` | input, verifying |

## 6. Design system (P0)

- **Brand**: teal primary `#0FA7A3` on light neutral surfaces; navy `#12224D` for depth; gold `#C89B3C` reserved for membership. Status colours for success/danger/warning.
- **Type**: system font stack; scale 11–28 with weights 500–800; ₹ formatting via `en-IN` locale.
- **Shape**: 12/16/24 radii, soft shadows, chip-driven interactions.
- **Components**: `Button, Chip, Card, SectionHeader, Badge, Stars, PricePair, Stepper, InputField, ListItem, EmptyState, Toast, Header, Timeline, PriceSummary, ProductCard, BannerCarousel`.
- **Product art**: frames are rendered as **parametric SVG** (`GlassesArt` — 8 frame shapes × any colourway; `FaceArt` — 6 face shapes × 3 skin tones). This keeps P0 fully offline/self-contained and is replaced by CDN photography + GLB models in P1/P2 behind the same `ProductArt` component interface.
- **Accessibility**: 44-pt touch targets, contrast-checked palette, labels on icon buttons, dynamic-type-safe layouts.

## 7. Data model (P0 = TypeScript source of truth)

```ts
type Category  = 'eyeglasses' | 'sunglasses' | 'computer' | 'contacts' | 'kids';
type FrameShape = 'round'|'square'|'wayfarer'|'cateye'|'aviator'|'hexagon'|'clubmaster'|'oval';
type FaceShape  = 'oval'|'round'|'square'|'heart'|'diamond'|'oblong';

Product      { id, name, brand, category, shape, colors: ColorVariant[], sizes[], price, mrp,
               rating, ratingCount, tags[], isBlu?, description, recommendedFor: FaceShape[] }
ColorVariant { id, name, frameColor, lensColor? }
LensPackage  { id, name, price, blu?, description }        // resolved per category
CartItem     { key, productId, colorId, sizeLabel, lensId?, qty }
Prescription { id, memberName, relation, type, date, od {sph,cyl,axis,add}, os {…}, pd?, notes? }
Address      { id, label, name, phone, line1, line2, city, state, pincode }
Order        { id, placedAt, items[], totals, paymentMethod, status, timeline[], courier?, awb?, eta?, addressId }
EyeTestBooking { id, city, address, date, slot, fee, status }
Coupon       { code, label, kind: 'flat'|'percent', value, minOrder?, maxOff? }
```

**Pricing engine** (`src/utils/pricing.ts`, shared by cart/checkout/orders): line = (frame + lens) × qty; Gold BOGO = cheapest eligible frame unit free when member holds ≥ 2 frame units; coupon applies after BOGO; delivery free ≥ ₹999 else ₹99; COD +₹49.

## 8. State architecture (P0)

Zustand stores (in-memory; persistence lands in P1 with AsyncStorage + server sync):

| Store | Owns |
|---|---|
| `useCart` | items, coupon, add/remove/qty/clear |
| `useUser` | session, gold membership, addresses, wishlist |
| `useOrders` | seeded + placed orders, cancel/return transitions |
| `usePrescriptions` | family Rx CRUD |
| `useBookings` | eye-test bookings |
| `useTryOn` | frame handoff PDP → Try-On |
| `useToast` | global snackbar |

Server state in P1 moves to TanStack Query with the zustand stores retained for pure client state (cart draft, try-on session).

## 9. Backend API design (P1 target)

`https://api.friendsoptical.in/v1` — REST + JSON, JWT bearer auth, cursor pagination.

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/otp/request`, `POST /auth/otp/verify`, `POST /auth/refresh`, `DELETE /auth/account` |
| Catalog | `GET /products?category&shape&rec&sort&cursor`, `GET /products/:id`, `GET /banners` |
| Cart/Orders | `POST /cart/price` (server repricing), `POST /orders`, `GET /orders`, `GET /orders/:id`, `POST /orders/:id/cancel`, `POST /orders/:id/return` |
| Payments | `POST /payments/razorpay/order`, `POST /payments/razorpay/verify` (signature check server-side) |
| Rx | `GET/POST/DELETE /prescriptions` (field-level encryption) |
| Eye test | `GET /eyetest/slots?pincode&date`, `POST /eyetest/bookings`, `DELETE /eyetest/bookings/:id` |
| Membership | `GET /membership`, `POST /membership/subscribe` |

Non-breaking contract rule: mobile reads through a versioned BFF; catalog fields are additive-only within a major version.

## 10. Production architecture decisions

### 10.1 Live AR try-on (P2) — decision record

| Option | Pros | Cons |
|---|---|---|
| **DeepAR / Banuba SDK** | Fastest to ship, battle-tested occlusion & tracking | $$$ per-MAU licence, black box, asset format lock-in |
| **MediaPipe FaceLandmarker + react-native-vision-camera + three.js (expo-gl)** | Free, on-device, full control, our GLB pipeline | We own tracking quality tuning (lighting, pose), 4–6 wks extra |
| ARKit/ARCore native face tracking | Best quality per-platform | Two native codebases, ARCore face APIs deprecated on some devices |

**Recommendation:** start P2 with **MediaPipe + VisionCamera frame processors** (worklet → landmarks → anchor GLB glasses via three.js), keep DeepAR as a buy-fallback if tracking quality misses bar after 3 sprints. Frame assets: GLB + Draco ≤ 400 KB/SKU with per-SKU fit metadata (bridge offset, temple splay). Scale calibration from stored PD when available.

### 10.2 Face analysis (P2)
On-device only: landmarks → ratios → face-shape classification (rules first, tiny model later). No selfie upload by default (DPDP data-minimisation); the P0 UI already frames the flow this way.

### 10.3 Payments, logistics, notifications (P1)
Razorpay (UPI intent + cards + COD bookkeeping); Delhivery/BlueDart via webhooks into an order state machine; FCM + APNs for order transitions and optician-en-route alerts.

## 11. Non-functional requirements

| Area | Requirement |
|---|---|
| Performance | Cold start ≤ 2.5 s p90 (mid Android); PDP TTI ≤ 800 ms warm; 60 fps try-on interactions; Hermes + React Compiler enabled |
| Reliability | Crash-free ≥ 99.8%; offline-tolerant browse (P1 cache); optimistic cart with server reconcile |
| Security | JWT rotation, cert pinning (P1), no secrets in app, jailbreak/root advisory only |
| Privacy | DPDP Act: consent screens, Rx field-level encryption, selfie never uploaded by default, delete-my-data flow |
| Accessibility | WCAG AA contrast, screen-reader labels, min 44 pt targets |
| i18n | ₹ + en-IN in P0; string extraction ready; hi/ta/te/bn in P4 |
| Testing | Unit (Jest) on pricing/stores; RN Testing Library on components; Maestro E2E on buy-flow; EAS Build + GitHub Actions CI |

## 12. Repository structure (P0)

```
app/                     # expo-router routes (see §4)
src/
  components/            # design system + feature components
  data/                  # mock catalog, coupons, cities, FAQs, reviews
  store/                 # zustand stores
  theme/                 # tokens (colors, spacing, radius, type)
  types/                 # domain models
  utils/                 # pricing engine, formatters
docs/SPEC.md             # this document
```

## 13. Risks & mitigations

| Risk | Mitigation |
|---|---|
| AR tracking quality on low-end Android | Device-capability gate → fall back to studio preview (already built in P0) |
| COD abuse / RTO cost | COD caps, OTP-confirmed COD, prepaid nudges (₹49 fee shown in P0) |
| Rx data breach | Field-level encryption, no Rx in logs/analytics, DPDP audits |
| Licence cost creep (AR SDK) | Build-first strategy (§10.1) with buy-fallback gate |
| Catalog art vs reality gap in P0 demos | All art clearly parametric/illustrative; photography lands with P1 CDN |

## 14. Runbook — this deliverable

```bash
npm install
npm run ios        # or: npm run android / npm run web
```

Demo script: Home → face analysis (scan) → shop recommended → PDP → Try-On → add to cart → apply `WELCOME200` → checkout (COD) → track order → join Gold → watch BOGO apply in cart → book home eye test (fee waived) → add a family prescription. Login OTP accepts any 4 digits.
