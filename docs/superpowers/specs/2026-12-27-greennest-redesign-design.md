# GreenNest — Production-Grade Botanical E-Commerce & Consultation Platform Design Spec

**Date:** 2026-12-27  
**Status:** Ready for User Approval (Builder Check Completed)  
**Target:** Client-ready, sellable D2C Indoor Plant Store + Expert Consultation Platform  
**Stack:** React 19, Vite 7, React Router 7, Tailwind CSS v4, Framer Motion, Lucide React, React Toastify, Firebase Auth (with Firestore-ready persistence + automatic `localStorage` fallback)

---

## 1. Intent & Why

GreenNest began as a beginner React learning project with partial scaffolding, placeholder pages (`/plants` showing "COMING SOON"), broken interactive CTAs, scattered hardcoded hex colors, and production-breaking bugs (case-sensitive Firebase import, broken `AuthLayout` navigation reference, missing `type="button"` on Google sign-in controls).

The goal is to transform GreenNest into a **commercial, production-grade website ready to pitch and sell** to boutique nurseries, indoor plant retailers, or template/product buyers. To command commercial value, the site must:

1. Feel like an established, calm, trustworthy botanical flagship brand—not a student template or generic DaisyUI demo.
2. Work end-to-end out of the box for any visitor or prospective buyer with **zero backend friction**: full browsing, filtering, cart, checkout, wishlist, plant care diagnostics, interactive plant finder quiz, expert profiles, consultation booking, and a multi-tab user dashboard.
3. Enforce a disciplined, **segmented fixed color system** rooted in human and platform psychology.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Complete every unfinished page and replace every dead link/button with real, cohesive functionality.
- Fix all existing runtime, routing, accessibility, and build-portability bugs.
- Implement a full D2C e-commerce storefront (catalog, live search/filter/sort, rich product details with pot variants, slide-over cart drawer, multi-step checkout with promo codes & order confirmation, wishlist).
- Upgrade expert consultations into a real booking flow (expert picker, session type, date/time slot, plant concern, validation, confirmation, and persistence to user dashboard).
- Add high-value differentiators: Interactive **3-Step Plant Finder Quiz**, **Plant Care & Problem Diagnostic Hub (`/care`)**, **Expert Profile Modal/View**, and **Account Dashboard (`/profile`)** with Profile, Orders, Consultations, and Wishlist tabs.
- Ship complete supporting pages (`/about`, `/contact`, `/privacy`, and a styled `404` catch-all route) plus production documentation (`README.md`, `PRODUCT.md`, `DESIGN.md`).
- Deliver responsive layouts across `375px`, `768px`, `1024px`, and `1440px`, WCAG AA contrast (`≥ 4.5:1`), visible keyboard focus, and `prefers-reduced-motion` compliance.

### Non-Goals
- Live merchant payment processing (Stripe / SSLCommerz API keys) — checkout is production-structured with clean payment adapter boundaries and simulated instant order creation so demos work immediately without credentials.
- Multi-tenant seller/admin CMS backend — catalog data lives in structured JSON/JS modules (`src/data/`) with clean service hooks so a buyer can later swap in Firestore or any REST/Shopify backend.
- Dark mode toggle — the user explicitly requested a **segmented, fixed selected color theme**. Dark botanical surfaces are used intentionally as structural color-blocks (header, trust/editorial bands, footer), not as a user-toggled theme.

### Anti-Goals (What would make this feel like a failure)
- Generic AI aesthetics: no glowing neon/glassmorphism cards, no gradient headings, no kicker/eyebrow labels above every heading, no emojis used as UI icons, no bouncy/looping animations on every card.
- Locking product browsing behind login (in the old app, `/plantDetails/:id` forced login—this destroys e-commerce conversion).
- Empty or broken states when Firebase env vars or Firestore rules aren't configured.

---

## 3. Approaches Considered

### Approach 1: Editorial Botanical Flagship — *"Living Sanctuary"* (Selected)
- **Visual Direction:** Calm, tactile botanical flagship modeled on disciplined color-block rhythm (inspired by Oura's warm-paper wellness + Starbucks' multi-tier forest retail discipline). Segmented 60/30/10 fixed palette (Warm Limestone canvas, Deep Forest & Living Spruce brand anchor, Kiln Terracotta conversion CTA). Distinctive typography pairing (**Spectral** serif display + **Manrope** UI/body sans). Pure custom Tailwind v4 semantic design tokens (removing conflicting DaisyUI theme overrides).
- **Features:** Full storefront + Cart Drawer + Checkout + Interactive 3-Step Plant Finder Quiz + Plant Care & Diagnostic Hub + Full Consultation Booking + Multi-Tab User Dashboard + Supporting Pages (`/about`, `/contact`, `/privacy`, `404`).
- **Persistence:** Firebase Auth + unified `storageService` (persists cart, wishlist, orders, consultations per user UID or guest session in `localStorage`, with clean async interface ready for Firestore drop-in).
- **Trade-offs:** Drops DaisyUI component classes in favor of clean custom Tailwind v4 components so visual craft and token consistency are 100% controlled.

### Approach 2: High-Conversion Retail Grid (Rejected)
- Stark white Shopify-style dense product grid with bright emerald + urgent orange accents, skipping the Plant Finder Quiz and Care Hub depth.
- *Why rejected:* Blends in with commodity e-commerce templates and under-leverages GreenNest's consultation & care identity.

### Approach 3: Firebase-First Strict Firestore + Mini Admin (Rejected)
- Moves all products, orders, and consultations strictly to Firestore with an `/admin` panel.
- *Why rejected:* Breaks instant out-of-the-box demos for buyers unless Firestore rules and seed scripts are manually provisioned first.

---

## 4. Visual System & Segmented Fixed Color Theme (Psychology-Grounded)

### Physical Scene & Mode
- **Scene:** A sunlit apartment room with ceramic terracotta pots, limewashed walls, and deep-green indoor foliage—visited on desktop and mobile while browsing calmly or booking plant care help.
- **Color Strategy:** Full Segmented 4-Role Palette using disciplined **60 / 30 / 10** proportions and solid color-block page rhythm (Warm Limestone → Crisp White → Deep Forest Anchor Band → Soft Eucalyptus Utility Zone → Deep Forest Footer).

### Fixed Semantic Color Tokens (`src/index.css`)
| Role | Token | Hex | Contrast / Psychology Rationale |
|---|---|---|---|
| **Canvas (60%)** | `--gn-canvas` | `#F5F2EB` | Warm limestone ground reduces harsh white glare and evokes natural clay/linen. |
| **Surface** | `--gn-surface` | `#FFFFFF` | Crisp product cards, drawers, forms, and modals with quiet elevation. |
| **Surface Subtle** | `--gn-surface-subtle` | `#EAE5DA` | Secondary wells, spec badges, input fills, and image placeholders. |
| **Brand Anchor (30%)** | `--gn-forest` | `#123524` | Deep botanical forest for Navbar, Footer, and editorial contrast bands; signals living trust and lowers cognitive stress. |
| **Brand Primary** | `--gn-spruce` | `#1D5239` | Living spruce for primary links, active filter pills, focus rings, and secondary buttons (`> 8.5:1` on white). |
| **Brand Soft Wash** | `--gn-eucalyptus` | `#E2EDE6` | Pale botanical wash for verified stock badges, pet-safe pills, and care-tip callouts. |
| **Action Accent (10%)** | `--gn-terracotta` | `#B85632` | Kiln terracotta clay—complementary to forest green, evokes handcrafted ceramic pots, drives high-contrast CTA clicks (`4.7:1` with `#FFFFFF` text) without looking like discount orange. |
| **Action Hover** | `--gn-terracotta-hover` | `#9B4425` | Deepened terracotta press/hover state (`6.1:1` with `#FFFFFF`). |
| **Text Primary** | `--gn-ink` | `#16241C` | Forest-tinted charcoal ink (never pure `#000000`); `14.2:1` on `#F5F2EB`. |
| **Text Secondary** | `--gn-ink-muted` | `#4A5D52` | Moss-tinted slate for descriptions and metadata; `6.2:1` on `#F5F2EB` and `6.9:1` on `#FFFFFF`. |
| **Border Hairline** | `--gn-border` | `#DDD7CA` | Warm stone hairline dividers and card borders. |
| **Rating Accent** | `--gn-gold` | `#9A6B16` | Harvest gold reserved strictly for star ratings and top-rated indicators. |
| **Error / Destructive** | `--gn-error` | `#B91C1C` | Form errors, out-of-stock alerts, and delete actions. |

### Typography
- **Display / Headings:** `Spectral` (Google Fonts: weights 400, 500, 600, 700 + italic 400/500) — warm botanical editorial serif with strong legibility.
- **Body / UI:** `Manrope` (Google Fonts: weights 400, 500, 600, 700) — crisp humanist-geometric sans with clean `tabular-nums` for prices, quantities, and ratings.
- **Craft Rules:**
  - Base `16px`, body line-height `1.6`, readable measure `65ch` max on prose blocks.
  - Strictly **no kicker/eyebrow uppercase labels** above headings.
  - All prices, ratings, and stock counts use `font-variant-numeric: tabular-nums`.
  - Custom `::selection` (`#E2EDE6` background, `#123524` ink), custom subtle scrollbars, and consistent `2px` `#1D5239` focus-visible rings.
  - Zero emoji icons — use `lucide-react` exclusively with uniform `1.75` stroke weight.

### Motion Grammar
- Restraint over noise: remove all infinite bouncing/pulsing/floating animations from the old codebase.
- Author purposeful transitions using Framer Motion with exponential ease-out (`[0.22, 1, 0.36, 1]`):
  - Slide-over Cart Drawer & Mobile Nav Drawer transitions.
  - Smooth tab indicator / filter list transitions.
  - Subtle `150–250ms` hover elevation and image scale (`1.03`) on product cards.
  - Respect `prefers-reduced-motion` globally via Framer Motion `<MotionConfig reducedMotion="user">` and CSS media query.

---

## 5. Information Architecture & Route Map

All pages render inside `RootLayout` (sticky `Navbar` + `Outlet` + `Footer` + global `CartDrawer` + `ExpertProfileModal` + scroll-to-top on route change).

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | **Home Flagship:** Editorial hero, trust strip, category showcase, Top Rated Plants (6 featured), 3-Step Interactive Plant Finder Quiz, Plant of the Week (Aloe Vera with live Add to Cart & View Details), Meet Our Green Experts (clickable profile modal + direct booking link), Care Hub teaser, Customer Testimonials, Newsletter signup. |
| `/plants` | Public | **Plant Shop Catalog:** Replaces "COMING SOON". 16 curated indoor plants, live search input, category pills, care-level filter (`Easy`, `Moderate`, `Expert`), light requirement filter (`Low Light`, `Indirect`, `Bright`), Pet-Safe toggle, price range slider/select, sort (`Featured`, `Price: Low to High`, `Price: High to Low`, `Top Rated`), active filter chips with "Clear all", and empty-state recovery. |
| `/plants/:id` *(+ legacy alias `/plantDetails/:id`)* | Public | **Plant Details:** Full product gallery/image, pot size selector (`Small 4"`, `Medium 6"`, `Large 8"` with real price adjustment) & ceramic pot finish (`Terracotta`, `Matte Chalk`, `Sage Glaze`), quantity stepper, `Add to Cart` + `Wishlist` toggle, stock indicator, detailed 4-metric Care Card (Light, Water, Humidity, Pet Safety), expandable Care & Repotting Guide, verified customer reviews (with ability to submit a review when signed in), "Book Care Consultation for this Plant" link (pre-selects plant), and Related Plants grid. |
| `/care` | Public | **Plant Care & Diagnostic Hub:** Interactive symptom checker ("Yellowing leaves", "Crispy brown tips", "Drooping stems", "Slow growth", "Pests") with cause & step-by-step fix cards, plus filterable seasonal care guides (Watering, Light, Soil & Repotting, Fertilizing, Humidity) and quick CTA to book a botanist. |
| `/consultation` | Public (auto-fills user info if signed in) | **Expert Consultation Booking:** Two-column layout. Left: select Expert (pre-selectable via query param `?expert=slug` or `?plant=id`), session type (`Quick Care Check 20m — Free`, `Home Styling Session 45m — $29`, `Plant Rescue Diagnosis 30m — $19`), preferred date picker (next 14 days), available time slots, optional plant selection & concern notes. Right: sticky Booking Summary card. Real validation, confirmation modal with booking reference ID, and persistence to User Dashboard. |
| `/checkout` | Public (guest checkout allowed; links to account if signed in) | **Checkout & Order Confirmation:** Two-column layout. Left: Shipping details, delivery speed (`Standard Free over $50 / $8`, `Express 2-Day $16`), demo payment method tabs (`Card`, `Mobile Wallet`, `Cash on Delivery`) with clearly labeled demo-safe form validation. Right: Order summary with promo code (`GREEN10` for 10% off, `WELCOME15` for 15% off). Submitting creates a persistent Order record, clears cart, and renders an Order Confirmation receipt view with Order ID and link to view in Profile / continue shopping. |
| `/profile` | Protected (`PrivateRoute`) | **User Account Dashboard:** Sidebar/tab navigation with 4 views: **(1) Overview & Profile** (edit displayName, photoURL, bio/home light preference), **(2) My Orders** (order history cards with status badges, items, totals), **(3) My Consultations** (upcoming booked sessions with expert, date/time, topic, cancel option), **(4) Saved Wishlist** (saved plants with 1-click Move to Cart or Remove). |
| `/wishlist` | Public (guests & signed-in users) | **Saved Wishlist Page:** Accessible directly from the Navbar heart icon so guests can view and move saved plants to cart without hitting a login wall; prompts guests to sign in to sync across devices. |
| `/auth/login`, `/auth/register`, `/forgetPass/:email?` | Public (redirects if already logged in) | **Authentication Suite:** Split botanical editorial layout (photo + brand promise on desktop, clean form card), Firebase Email/Password + Google OAuth, inline password strength feedback on Register, fixed `type="button"` on Google OAuth buttons, toast notifications, and clean password reset flow (no jarring `window.open` popup; shows clear confirmation state). |
| `/about`, `/contact`, `/privacy` | Public | **Brand & Trust Pages:** Replaces dead footer links. About Us (nursery philosophy, sustainable packaging, botanist team), Contact (working validated contact form + nursery hours/location), Privacy & Shipping Policy (clear commercial storefront terms). |
| `*` | Public | **404 Not Found:** Styled botanical 404 page with quick links back to Home and Plant Shop. |

---

## 6. Data Model & State Architecture

### Curated Catalog & Domain Data (`src/data/`)
- **`src/data/plants.js`** (and synchronized `public/plants.json` for backward compatibility): **16 rich indoor plants** (preserving all original 6 plants with their IDs 1–6: Snake Plant, Peace Lily, ZZ Plant, Aloe Vera, Rubber Plant, Pothos, plus 10 curated additions like Monstera Deliciosa, Fiddle Leaf Fig, Calathea Orbifolia, Boston Fern, Jade Plant, String of Pearls, Bird of Paradise, Parlor Palm, Chinese Money Plant, Philodendron Pink Princess).
  - Verified reliable high-resolution botanical photography (existing working images + verified Unsplash indoor plant photo URLs, with a graceful image fallback handler so no broken image tile ever appears).
  - Fields per plant: `plantId`, `slug`, `plantName`, `botanicalName`, `category`, `price` (base 4" price), `rating`, `reviewCount`, `availableStock`, `careLevel` (`Easy` | `Moderate` | `Expert`), `light` (`Low Light` | `Bright Indirect` | `Direct Sun`), `water` (`Every 2-3 weeks` etc.), `humidity` (`Low` | `Medium` | `High`), `petSafe` (boolean), `airPurifying` (boolean), `featured` (boolean), `badge` (`Best Seller` | `Pet Safe` | `Low Light` | `Rare` | null), `description`, `careGuide` (`{ watering, sunlight, soil, fertilizing, proTip }`), `providerName`, `image`, `reviews` (initial curated reviews).
- **`src/data/experts.js`** (and synchronized `public/expert.json`): **4 original fictional botanist personas** *(Design Call: replaces the 4 real living public figures in the legacy `expert.json` to eliminate commercial right-of-publicity risk when selling the website)* — Dr. Maya Lin (Indoor Ecology & Air-Purifying Specialist), Mateo Alvarez (Light, Soil & Botanical Diagnostics), Clara Osei (Biophilic Interior Plant Stylist), and Hannah Lindqvist (Rare Foliage & Propagation Specialist) — with verified royalty-free portraits and rich fields (`id`, `slug`, `name`, `role`, `experience`, `rating`, `sessionsCompleted`, `specialties[]`, `availability`, `bio`, `specialization`, `img`).
- **`src/data/careGuides.js`**: Structured data for the Plant Care Hub (5 care pillars + 6 interactive diagnostic symptoms with causes, immediate fixes, and recommended hardy plants).
- **`src/data/testimonials.js`**: Curated customer testimonials for Home social proof (clearly authored demo showcase content).

### React Context Providers (`src/Provider/`)
1. **`AuthProvider.jsx`**:
   - Fix case-sensitive import to `../Firebase/firebase.config`.
   - **Dual-Mode Auth Adapter *(Design Call)*:** Uses real Firebase Auth (Email/Password + Google OAuth + Password Reset) whenever valid Firebase env vars are present, AND includes a seamless **Demo Account ("Continue with Demo Account")** flow backed by `localStorage` so prospective buyers or evaluators can test `/profile`, profile editing, orders, consultations, and review submission immediately even without configuring `.env.local` or creating a Firebase account. Demo sessions display a subtle non-intrusive "Demo Mode" pill in the Profile view.
   - Expose `user`, `isDemoUser`, `authAvailable`, `loading`, `createUser`, `signIn`, `signInDemo`, `handleGoogleSignIn`, `logOut`, `updateUser`, `resetPassword`.
2. **`StoreProvider.jsx`** (unified e-commerce & consultation state, persisted via `src/services/storageService.js`):
   - **Cart:** `cartItems` (keyed by `plantId + potSize + potColor`), `isCartOpen`, `openCart`, `closeCart`, `addToCart`, `updateQuantity`, `removeFromCart`, `clearCart`, `cartCount`, `cartSubtotal`.
   - **Wishlist:** `wishlistIds`, `toggleWishlist`, `isWishlisted`.
   - **Orders:** `orders`, `placeOrder(orderPayload)` → generates `GN-YYYY-XXXX` order ID, saves per-user (or guest), returns created order. Checkout receipt renders the full order inline for guests with an optional "Sign in to save & track in Profile" CTA (and direct "View in Profile" link for signed-in users).
   - **Consultations:** `consultations`, `bookConsultation(bookingPayload)`, `cancelConsultation(bookingId)`.
   - **Plant Reviews:** `getReviewsForPlant(plantId)`, `addPlantReview(plantId, review)`.
   - **Guest-to-User Merge on Sign-In *(Design Call)*:** Storage keys are namespaced by `user?.uid || "guest"`. When a user signs in (via Firebase or Demo Account), any existing `"guest"` cart items, wishlist IDs, orders, and consultations are automatically merged/deduplicated into `user.uid` (and the guest buffer cleared) so nothing ever disappears across authentication transitions. `storageService.js` exposes a clean async-friendly boundary so a buyer can swap in Firestore in a single file.

---

## 7. Key Existing Bugs to Resolve

1. `src/Provider/AuthProvider.jsx` & `src/Pages/ForgetPass.jsx`: Fix lowercase `../firebase/firebase.config` import → `../Firebase/firebase.config` (prevents Linux/Vercel/Netlify build failure).
2. `src/Root/AuthLayout.jsx`: Replace broken `navigation.state` with `useNavigation()` from `react-router` and import `Loading` (or unify into `RootLayout`).
3. `src/Pages/Login.jsx` & `src/Pages/Register.jsx`: Add `type="button"` to Google OAuth buttons so they never trigger form submission; fix invalid Firebase error codes (`auth/invalid-credential` for Firebase v10+/v12).
4. `src/Pages/ConsultationForm.jsx`: Wrap fields in a semantic `<form onSubmit={...}>` with proper field labels (`htmlFor`/`id`) and accessible error feedback.
5. `src/Components/PlantExpert.jsx`: Fix missing `key` (`expert.id` was `undefined` in `expert.json`) and wire up real interactive Expert Profile modal + direct consultation link.
6. `src/Pages/PlantDetails.jsx` & `src/Routes/Router.jsx`: Make plant details public (`/plants/:id` + alias `/plantDetails/:id`) and protect `/profile` with `PrivateRoute` instead.
7. `src/index.css`: Replace conflicting DaisyUI theme tokens with clean Tailwind v4 `@theme` + custom CSS variables for the fixed GreenNest palette.
8. `README.md`, `PRODUCT.md`, `DESIGN.md`: Replace default Vite README with a commercial-grade project README (features, setup, env vars, architecture, deployment) and author Impeccable's `PRODUCT.md` and `DESIGN.md`.

---

## 8. Verification Plan

Before marking implementation complete:
- `npm run build` succeeds with zero errors and clean asset bundling.
- `npm run lint` passes with zero errors.
- Visual and interactive verification in a live browser (`http://localhost:5173`) across desktop (`1440px`) and mobile (`375px`):
  - Home page visual hierarchy, fixed color palette adherence, zero broken images, Quiz interaction, Expert modal.
  - `/plants` live search, category/care/pet-safe filters, sorting, and empty state.
  - `/plants/:id` pot variant pricing, Add to Cart → Cart Drawer opens → quantity adjust → `/checkout` promo code `GREEN10` → order confirmation receipt.
  - `/care` symptom diagnostic interaction.
  - `/consultation` full booking flow + confirmation modal.
  - `/profile` protected redirect when logged out + all 4 tabs functional.
  - `/about`, `/contact`, `/privacy`, and `/nonexistent` (404) routes.

---

## 9. Left to the Builder

- Exact component file decomposition under `src/Components/` and `src/Pages/` (keeping files cohesive, modular, and easy for a buyer to customize).
- Specific Unsplash botanical photography URLs (each must be verified to load cleanly with fallback handling).
- Microcopy polish, empty-state messaging, and responsive breakpoint fine-tuning within the color, typography, and craft rules above.
