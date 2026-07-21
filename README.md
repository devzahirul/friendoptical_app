# Friends Optical 👓

A LensKart-style eyewear commerce app for India — 3D virtual try-on, AI face analysis, home eye
tests, Blu lenses, prescription management, Gold membership, and COD-friendly ordering.

**Phase 0 (current):** full production UI in React Native (Expo SDK 57 + TypeScript + expo-router)
running on mock data. The complete product & technical specification lives in
[`docs/SPEC.md`](docs/SPEC.md).

## Run it

```bash
npm install
npm run ios        # iOS simulator
npm run android    # Android emulator
npm run web        # browser
```

Or `npx expo start` and scan the QR with Expo Go.

## Demo script

Home → **AI Face Analysis** (scan) → shop recommended → product page → **Try-On Studio** →
add to cart → apply coupon `WELCOME200` → checkout with **COD** → track the order →
join **Gold** (watch BOGO auto-apply in cart) → book a **home eye test** (fee waived for Gold) →
add a family **prescription**. Login OTP accepts any 4 digits.

## Project layout

```
src/app/           expo-router routes (5 tabs + 15 stack screens)
src/components/    design system + parametric SVG art (frames & faces)
src/data/          mock catalog (22 SKUs), coupons, FAQs, seed orders
src/store/         zustand stores (cart, user, orders, Rx, bookings, try-on)
src/theme/         design tokens
src/utils/         pricing engine (BOGO/coupons/delivery/COD), formatters
docs/SPEC.md       product + engineering specification (source of truth)
```

## What's mocked vs. planned

Everything renders through interfaces the production build will keep: parametric SVG product art
swaps to CDN photography (P1), the try-on "studio preview" swaps to live camera AR (P2), and the
in-memory stores swap to API-backed state (P1). See `docs/SPEC.md` §2 for the phase plan and
§10 for the AR architecture decision record.
