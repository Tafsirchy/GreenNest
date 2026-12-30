# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary customers:** Urban homeowners, apartment renters, and indoor-gardening enthusiasts who want healthy, room-matched houseplants, honest care guidance, and access to botanist consultations.
- **Commercial buyers:** Plant nurseries, boutique indoor-plant brands, and digital storefront clients evaluating GreenNest as a turnkey, sellable D2C web platform.

## Product Purpose

GreenNest is an indoor plant boutique storefront and botanical care consultation platform ("A Home for Your Plants"). It helps visitors discover houseplants matched to their lighting, pet-safety, and maintenance needs, purchase plants with chosen ceramic pot sizes and finishes, diagnose common plant care problems, and book 1-on-1 sessions with specialists.

Success means a visitor can browse without login friction, find the right plant in under a minute, complete a clear checkout or consultation booking, and return to a unified account dashboard tracking orders, sessions, and saved plants.

## Positioning

Unlike generic e-commerce templates that only list SKUs, GreenNest pairs nursery-grade plant commerce with living care support: an interactive 3-step Plant Finder Quiz, a symptom-driven Plant Care & Diagnostic Hub, and integrated botanist consultations directly connected to individual plants.

## Operating Context

- Evaluated and used across desktop (`1440px`), tablet (`768px`), and mobile (`375px`) web browsers.
- Runs as a Next.js 15 App Router + React 19 application with SSR/SSG product pages, dynamic SEO metadata, REST API route handlers, and Vercel/Node.js deployment readiness.
- Must work immediately out of the box in demo environments without requiring Firestore provisioning, while maintaining real Firebase Auth support when `.env.local` credentials are configured.

## Capabilities and Constraints

- **Commerce:** Searchable and multi-facet filterable catalog (16 curated indoor plants), public product detail pages with pot size and ceramic finish variant pricing, slide-over cart drawer, multi-step demo-safe checkout with promo codes (`GREEN10`, `WELCOME15`), and wishlist.
- **Botanical Care & Consultation:** 3-step Plant Finder Quiz, interactive Plant Care & Problem Diagnostic Hub, clickable expert profiles, and full consultation scheduling (expert, session type, date, time slot, plant topic).
- **Account & Persistence:** Dual-mode authentication (Firebase Auth Email/Password + Google OAuth, plus 1-click Demo Account fallback), protected 4-tab User Dashboard (`/profile`), public `/wishlist`, and automatic Guest-to-User state merging on sign-in.
- **Constraints:** Fixed segmented color system (no user-toggled dark mode); simulated checkout payment step ready for later gateway integration (Stripe/SSLCommerz); fictional original botanist personas for commercial safety.

## Brand Commitments

- **Name:** GreenNest (*A Home for Your Plants*).
- **Voice:** Calm, warm, knowledgeable, grounded—like an approachable neighborhood conservatory rather than loud retail hype.
- **Existing assets preserved:** `/green-house.png` favicon, `/images/alovera.jpg` editorial photography, bespoke typographic wordmark (`BrandLogo`), and the original 6 core plant IDs (`1–6`).

## Evidence on Hand

- Existing catalog baseline in `public/plants.json` (IDs 1–6: Snake Plant, Peace Lily, ZZ Plant, Aloe Vera, Rubber Plant, Pothos), expanded to 16 plants in `src/data/plants.js`.
- Original 4 fictional botanist personas in `src/data/experts.js` (replacing real living public figures previously in `public/expert.json` for commercial right-of-publicity safety).
- Demo testimonials and curated plant reviews are clearly authored showcase content.

## Product Principles

1. **Zero-friction discovery:** Never gate plant catalog or product detail pages behind authentication.
2. **Care-first merchandising:** Every plant communicates light, water, humidity, and pet-safety clearly before purchase.
3. **Psychology-aligned calm:** Every surface obeys the fixed 60/30/10 botanical palette so living photography and primary actions stand out effortlessly.
4. **Demo-ready commercial resilience:** Missing backend credentials or offline assets degrade gracefully with zero crashes or broken visuals.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast (`≥ 4.5:1` body text, `≥ 3:1` large display text).
- Full keyboard navigation, visible focus indicators, accessible dialog/drawer dismissal (`Escape`), semantic form labels, and `prefers-reduced-motion` support.
