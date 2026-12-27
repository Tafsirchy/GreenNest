<div align="center">

# GreenNest

**A Home for Your Plants — Production-Grade D2C Indoor Plant Storefront & Botanical Consultation Platform**

[![Live Demo](https://img.shields.io/badge/Live-mygreennest.vercel.app-123524?style=flat-square&logo=vercel&logoColor=white)](https://mygreennest.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15%20App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-1D5239?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-B85632?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase Auth](https://img.shields.io/badge/Auth-Firebase%20%2B%20Demo%20Mode-9A6B16?style=flat-square&logo=firebase&logoColor=white)](https://firebase.google.com/)

[Live Application](https://mygreennest.vercel.app) · [Product Specification](./PRODUCT.md) · [Design System](./DESIGN.md) · [API Reference](#api-reference)

</div>

---

## Overview

**GreenNest** is a commercial-ready direct-to-consumer (D2C) indoor plant e-commerce storefront and 1-on-1 botanical care platform engineered with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, and **Firebase Authentication**.

The platform combines editorial merchandising, interactive room-matching tools, symptom-based plant care diagnostics, server-validated checkout and consultation APIs, and a dual-mode authentication layer that supports both live Firebase Auth and zero-friction Demo evaluation out of the box.

---

## Table of Contents

- [Live Demo & Instant Evaluation](#live-demo--instant-evaluation)
- [Key Capabilities](#key-capabilities)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Design System](#design-system)
- [Application Routes](#application-routes)
- [API Reference](#api-reference)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Testing & Quality Assurance](#testing--quality-assurance)
- [Deployment](#deployment)
- [Documentation](#documentation)

---

## Live Demo & Instant Evaluation

**Production URL:** https://mygreennest.vercel.app

Every storefront, checkout, consultation, and account dashboard flow can be evaluated immediately without creating credentials:

| Feature | How to Try It |
| --- | --- |
| **1-Click Member Dashboard** | Visit `/auth/login` and click **Try Demo** (`amina.demo@greennest.shop`) |
| **Global Quick Search** | Press `⌘K` (macOS) or `Ctrl+K` (Windows/Linux) from any page |
| **Checkout Promo Codes** | Apply `GREEN10` (10% off) or `WELCOME15` (15% off) in `/checkout` |
| **Free Shipping Threshold** | Add `$50+` to the cart drawer to unlock complimentary nursery shipping |
| **3-Step Plant Finder** | Answer daylight, schedule, and pet-safety prompts on `/` to get matched species |

---

## Key Capabilities

### Storefront & Merchandising
- **Editorial Home Experience (`/`)**: Scroll-away announcement ribbon, frosted light flagship navbar, bespoke typographic wordmark, category showcase, curated 4-card bestseller grid, interactive **3-Step Plant Finder Quiz**, dynamic **Plant of the Week**, clickable resident botanist modals, care preview, shoppable customer stories, and warm-sand newsletter band.
- **Filterable Plant Catalog (`/plants`)**: 16 curated indoor species with live search, category/light/care-level/pet-safe/price filters, sorting, and URL query-parameter synchronization.
- **Static-Generated Product Detail Pages (`/plants/[id]`)**: Pot size (`4"`, `6" +$8`, `8" +$20`) and ceramic finish (`Kiln Terracotta`, `Matte Chalk`, `Sage Glaze`) variant pricing, tabbed care guide, persistent user reviews, related species, and pre-filled consultation links.

### Botanical Care & Consultations
- **Interactive Care Hub (`/care`)**: 5 foundational indoor care pillars plus a 6-symptom diagnostic checker with root-cause guidance and recommended remedies.
- **Botanist Booking Engine (`/consultation`)**: 4 resident specialists, 3 session tiers (including complimentary 20-minute Quick Care Checks), date/time slot selection, server-validated `POST /api/consultations`, and itemized confirmation modal.

### Commerce, Persistence & Auth
- **Slide-Over Cart & Server-Validated Checkout (`/checkout`)**: Real-time free-shipping progress bar, promo code validation, server-side total recalculation (`POST /api/orders`), stock clamping, and printable/itemized confirmation receipts.
- **Dual-Mode Authentication (`/auth/login`, `/auth/register`, `/forgetPass`)**: Distraction-free, viewport-fitted auth pages supporting Firebase Email/Password, Google OAuth, password reset, and 1-click Demo Mode.
- **Resilient State Persistence**: SSR-safe `useSyncExternalStore` backed by `localStorage` with corrupted-JSON recovery, array element sanitization, cross-tab synchronization, and automatic Guest → Member data merging on sign-in.

### Engineering, Performance & Accessibility
- **SEO & Metadata**: Dynamic per-plant `generateMetadata` and OpenGraph tags, `generateStaticParams` across all 16 product routes, auto-generated `/sitemap.xml` and `/robots.txt`, and server-side legacy redirect (`/plantDetails/[id]` → `/plants/[id]`).
- **Accessible, 60fps Dialogs**: Centralized `useDialogA11y` hook providing Escape dismissal, keyboard focus trapping, `{ preventScroll: true }` focus restoration, reference-counted viewport scroll locking with zero scrollbar layout shift, and GPU-composited scrims.
- **Route & Image Skeletons**: Warm-botanical loading skeletons (`loading.jsx`) across core routes and zero-wrapper image shimmer with SSR pre-hydration fallback handling in `PlantImage`.

---

## Architecture & Tech Stack

```mermaid
flowchart LR
  User["Browser Client"] --> AppRouter["Next.js 15 App Router<br/>(SSR / SSG / Metadata)"]
  AppRouter --> Views["Client Views & UI<br/>(React 19 + Tailwind v4 + Framer Motion)"]
  Views --> Store["StoreProvider<br/>(useSyncExternalStore + localStorage)"]
  Views --> Auth["AuthProvider<br/>(Firebase Auth + Demo Mode)"]
  Views --> API["Next.js Route Handlers<br/>(/api/plants, /api/experts, /api/orders, /api/consultations)"]
  API --> Domain["Shared Domain Layer<br/>(src/data/* + src/utils/pricing.js)"]
```

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| **Framework** | Next.js (App Router) | `15.x` | SSR, SSG, route handlers, metadata, sitemap |
| **UI Library** | React / React DOM | `19.2.x` | Concurrent UI, `useSyncExternalStore` |
| **Styling** | Tailwind CSS + PostCSS | `4.1.x` | `@theme inline` design tokens & utility system |
| **Motion** | Framer Motion | `12.x` | GPU-composited transitions with `reducedMotion="user"` |
| **Icons & Alerts** | Lucide React / React Toastify | `0.554` / `11.x` | Stroke-consistent botanical iconography & toasts |
| **Authentication** | Firebase Auth | `12.6.x` | Email/Password, Google OAuth, Password Reset |
| **Testing & Linting** | Node Test Runner / ESLint 9 | Built-in / `9.39` | Domain unit tests & React Hooks static analysis |
| **Hosting** | Vercel | Production | Edge CDN, serverless API routes, automatic HTTPS |

---

## Design System

GreenNest enforces a **fixed, segmented 60 / 30 / 10 botanical color palette** grounded in warm biophilic retail psychology (no dark-mode toggle). Full specifications live in [DESIGN.md](./DESIGN.md).

| Share | Token | Hex | Usage |
| --- | --- | --- | --- |
| **60% Neutral** | `--gn-canvas` / `--gn-surface` | `#F5F2EB` / `#FFFFFF` | Warm limestone canvas & crisp card surfaces |
| **30% Brand** | `--gn-forest` / `--gn-spruce` / `--gn-eucalyptus` | `#123524` / `#1D5239` / `#E2EDE6` | Editorial typography, brand badges, soft botanical highlights |
| **10% Action** | `--gn-terracotta` / `--gn-terracotta-hover` | `#B85632` / `#9B4425` | Primary conversion CTAs (Add to Cart, Checkout, Sign In) |
| **Typography** | `Spectral` + `Manrope` | — | Editorial serif headings paired with crisp geometric UI sans |

---

## Application Routes

| Route | Rendering | Access | Description |
| --- | --- | --- | --- |
| `/` | Static | Public | Flagship editorial storefront & 3-step Plant Finder |
| `/plants` | Static | Public | Searchable, multi-filter 16-species catalog |
| `/plants/[id]` | SSG (`16` paths) | Public | Product detail page with pot size/finish selector & reviews |
| `/plantDetails/[id]` | Dynamic Redirect | Public | Legacy URL permanent redirect → `/plants/[id]` |
| `/care` | Static | Public | 5 care pillars & 6-symptom interactive diagnostic tool |
| `/consultation` | Static | Public | 1-on-1 botanist scheduling workflow |
| `/wishlist` | Static | Public | Saved plants collection with quick add-to-cart |
| `/checkout` | Static | Public | Server-validated order summary, promos & receipt |
| `/profile` | Static | Protected | 4-tab member dashboard (Profile, Orders, Bookings, Wishlist) |
| `/auth/login` | Static | Auth (Chrome-free) | Sign in with Email, Google OAuth, or 1-click Demo |
| `/auth/register` | Static | Auth (Chrome-free) | Account creation with live password strength checks |
| `/forgetPass` & `/forgetPass/[email]` | Static / Dynamic | Auth (Chrome-free) | Password recovery flow |
| `/about`, `/contact`, `/privacy` | Static | Public | Brand story, nursery support & privacy policy |
| `/sitemap.xml`, `/robots.txt` | Static | Public | Auto-generated SEO crawl directives |

---

## API Reference

All API handlers live under `src/app/api/` and validate inputs server-side using the shared pricing and catalog modules.

| Endpoint | Method | Query / Body | Response |
| --- | --- | --- | --- |
| `/api/plants` | `GET` | `?q=`, `?category=`, `?light=`, `?care=`, `?petSafe=`, `?maxPrice=` | `{ count, plants[] }` |
| `/api/plants/[id]` | `GET` | Path param `id` (`1`–`16`) | `{ plant }` or `404` |
| `/api/experts` | `GET` | — | `{ experts[], sessionTypes[], timeSlots[] }` |
| `/api/orders` | `POST` | `{ items[], promoCode?, shippingAddress, paymentLast4? }` | Server-recalculated `{ id, status, totals, items[] }` (`201`) |
| `/api/consultations` | `POST` | `{ expertSlug, sessionId, date, timeSlot, name, email, plantId?, notes? }` | Verified `{ id, status, expertName, date, timeSlot }` (`201`) |

---

## Project Structure

```text
GreenNest/
├── public/
│   ├── images/                # Local fallback & botanical assets
│   ├── plants.json            # Synced static plant catalog export
│   └── expert.json            # Synced static botanist export
├── src/
│   ├── app/                   # Next.js App Router pages, loading states, SEO & API routes
│   │   ├── api/               # REST Route Handlers (plants, experts, orders, consultations)
│   │   ├── auth/              # Chrome-free login & register routes
│   │   ├── plants/[id]/       # SSG product routes + dynamic metadata
│   │   ├── globals.css        # Tailwind v4 @theme tokens, skeletons & scrollbar rules
│   │   ├── layout.jsx         # Root HTML shell, fonts & global metadata
│   │   └── providers.jsx      # MotionConfig, AuthProvider, StoreProvider & ToastContainer
│   ├── Components/            # Reusable UI, AppChrome, Navbar, Footer, CartDrawer, Modals, Skeletons
│   ├── views/                 # Client page views (Home, Plants, PlantDetails, Checkout, Profile, etc.)
│   ├── Provider/              # AuthProvider, StoreProvider & PrivateRoute
│   ├── Firebase/              # Safe conditional Firebase Auth initialization
│   ├── hooks/                 # useDialogA11y (focus trap, scroll lock, keyboard handling)
│   ├── data/                  # Authoritative catalogs (plants, experts, careGuides, testimonials)
│   ├── services/              # Resilient localStorage persistence & Guest→User merge engine
│   └── utils/                 # Variant pricing, promo codes & order total calculations
├── tests/
│   └── domain.test.mjs        # Node test suite for catalog, pricing & persistence invariants
├── DESIGN.md                  # Visual language, tokens & component guidelines
├── PRODUCT.md                 # Product positioning, personas & feature architecture
├── next.config.mjs            # Next.js configuration
├── eslint.config.mjs          # ESLint 9 flat configuration
└── package.json               # Project scripts & dependencies
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.x` (developed & verified on Node `24.x`)
- **npm** `>= 10.x`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Tafsirchy/GreenNest.git
cd GreenNest

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser. All storefront pages, API routes, cart, checkout, consultations, and the **Demo Account** work immediately without external credentials.

> **Tip:** Avoid running `npm run build` in the same working directory while `npm run dev` is active, as both share `.next/`. Stop the dev server first before running a local production build.

---

## Environment Variables

Firebase Authentication is **optional** for local evaluation and enabled automatically when the following public keys are present in `.env.local` (never commit `.env.local`):

```env
# Optional: Live Firebase Authentication
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Optional: Canonical production origin (auto-detected on Vercel via VERCEL_PROJECT_PRODUCTION_URL)
NEXT_PUBLIC_SITE_URL=https://mygreennest.vercel.app
```

---

## Testing & Quality Assurance

| Script | Command | Description |
| --- | --- | --- |
| **Development** | `npm run dev` | Starts Next.js development server with Fast Refresh |
| **Production Build** | `npm run build` | Compiles production bundle and pre-renders all static/SSG routes |
| **Production Start** | `npm run start` | Serves the compiled `.next/` production output |
| **Linting** | `npm run lint` | Runs ESLint 9 with React Hooks rules across the repository |
| **Unit Tests** | `npm test` | Executes `tests/domain.test.mjs` via Node's native test runner |

### Verified Test Coverage (`tests/domain.test.mjs`)
- Catalog integrity across all 16 indoor plant entries (preserving legacy IDs `1`–`6`)
- Schema completeness for resident experts, care guides, and testimonials
- Pot-size variant pricing math & promo code normalization (`GREEN10`, `WELCOME15`, invalid/whitespace handling)
- Free-shipping threshold calculation and non-negative order total clamping
- Corrupted `localStorage` JSON recovery, array sanitization, numeric wishlist coercion, and Guest → User merge with stock-cap enforcement

---

## Deployment

### Vercel (Recommended)

GreenNest is pre-configured for zero-config deployment on **Vercel**:

```bash
# Link project & deploy to production
vercel --prod
```

**Production Auth Checklist (if using Firebase Auth):**
1. Add the six `NEXT_PUBLIC_FIREBASE_*` keys to your Vercel project's **Environment Variables** (`Production` and `Preview`).
2. Add your production domain (e.g., `mygreennest.vercel.app`) under **Firebase Console → Authentication → Settings → Authorized domains**.

### Self-Hosted Node.js

```bash
npm ci
npm run build
npm run start
```

---

## Documentation

- **[PRODUCT.md](./PRODUCT.md)** — Commercial vision, target personas, user journeys, and feature breakdown.
- **[DESIGN.md](./DESIGN.md)** — Full 60/30/10 botanical color system, typography scale, spacing rhythm, and accessibility standards.

---

<div align="center">
  Built with care for indoor plant lovers · <a href="https://mygreennest.vercel.app">mygreennest.vercel.app</a>
</div>
