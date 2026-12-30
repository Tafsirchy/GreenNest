# GreenNest Production Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform GreenNest from an incomplete beginner React template into a commercial, production-grade D2C indoor plant store and botanical consultation platform with a fixed psychology-grounded color theme and zero-friction demo persistence.

**Architecture:** Modular React 19 + Vite 7 + React Router 7 + Tailwind CSS v4 SPA with clean semantic CSS custom properties (`--gn-*`), dual-mode Firebase/Demo authentication (`AuthProvider`), unified commerce & consultation state (`StoreProvider` + `storageService` with automatic guest-to-user merge), and cohesive editorial botanical components built without conflicting DaisyUI overrides.

**Tech Stack:** React 19, Vite 7, React Router 7, Tailwind CSS v4, Framer Motion (`MotionConfig reducedMotion="user"`), Lucide React, React Toastify, Firebase Auth v12, Node built-in test runner (`node --test`) for pure domain logic verification.

**Spec:** `docs/superpowers/specs/2026-12-27-greennest-redesign-design.md`

---

## Global Constraints

- **Fixed Segmented Palette (60/30/10, no dark-mode toggle):**
  - Canvas/Surfaces: `--gn-canvas: #F5F2EB`, `--gn-surface: #FFFFFF`, `--gn-surface-subtle: #EAE5DA`
  - Brand Anchor: `--gn-forest: #123524`, `--gn-spruce: #1D5239`, `--gn-eucalyptus: #E2EDE6`
  - Action Accent: `--gn-terracotta: #B85632`, `--gn-terracotta-hover: #9B4425`
  - Ink/Borders/Semantic: `--gn-ink: #16241C`, `--gn-ink-muted: #4A5D52`, `--gn-border: #DDD7CA`, `--gn-gold: #9A6B16`, `--gn-error: #B91C1C`
- **Typography:** Display/Headings in `Spectral` (Google Fonts), Body/UI in `Manrope` (Google Fonts). All prices, quantities, ratings, and stock counts use `tabular-nums`.
- **Craft Floor Bans:** No kicker/eyebrow labels above headings; no emoji icons (use `lucide-react` exclusively); no gradient text; no nested cards; no one-sided colored accent bars on rounded boxes; no infinite bouncing/pulsing animations.
- **Accessibility & Responsiveness:** WCAG AA contrast (`≥ 4.5:1` body, `≥ 3:1` large), visible `2px` `#1D5239` focus rings, keyboard-accessible drawers/modals (Escape to close), `prefers-reduced-motion` honored globally, zero horizontal overflow across `375px`, `768px`, `1024px`, `1440px`.
- **Portability:** Exact case-sensitive imports (`../Firebase/firebase.config`); zero crashes when `.env.local` Firebase keys are missing; zero broken external images (`PlantImage` fallback).

## Review Focus

1. **Corrupted or missing `localStorage` payloads:** `storageService` must safely catch JSON parse errors and quota errors, returning clean default state instead of crashing on boot. *(Pinned by Task 2 unit test)*
2. **Duplicate item merge on Guest → User sign-in:** When a guest adds `Snake Plant (Medium, Terracotta)` and signs into an account that already has `Snake Plant (Medium, Terracotta)` in its cart, quantities must sum (capped at available stock) rather than duplicating rows or dropping the guest cart; wishlist IDs, orders, and consultations must deduplicate by ID. *(Pinned by Task 2 unit test)*
3. **Promo code case/whitespace & invalid/expired input:** `GREEN10` (10% off) and `WELCOME15` (15% off) must match case-insensitively with trimmed whitespace, never discount below `$0`, and return a clear user-facing error message for unrecognized codes. *(Pinned by Task 2 unit test)*
4. **Unknown plant ID in `/plants/:id` or `/plantDetails/:id`:** Visiting `/plants/999` or `/plants/abc` must render a clean "Plant not found" recovery state with a link back to `/plants`, never an infinite loading spinner. *(Pinned by Task 5 verification)*
5. **Firebase env missing or network offline during auth:** Initializing Firebase without `VITE_apiKey` must not throw at module load time, and Login/Register must still allow 1-click "Continue with Demo Account" to exercise `/profile`, orders, consultations, and reviews. *(Pinned by Task 3 verification)*

---

## File Map

- **Foundation & Docs:** `index.html`, `src/index.css`, `PRODUCT.md`, `DESIGN.md`, `README.md`
- **Data & Pure Logic:** `src/data/plants.js`, `public/plants.json`, `src/data/experts.js`, `public/expert.json`, `src/data/careGuides.js`, `src/data/testimonials.js`, `src/utils/pricing.js`, `src/services/storageService.js`, `tests/domain.test.mjs`
- **Providers & Shell:** `src/Firebase/firebase.config.js`, `src/Provider/AuthProvider.jsx`, `src/Provider/StoreProvider.jsx`, `src/Provider/PrivateRoute.jsx`, `src/Root/RootLayout.jsx`, `src/Root/AuthLayout.jsx`, `src/main.jsx`, `src/Routes/Router.jsx`
- **Shared Components:** `src/Components/Navbar.jsx`, `src/Components/Footer.jsx`, `src/Components/CartDrawer.jsx`, `src/Components/ExpertProfileModal.jsx`, `src/Components/PlantImage.jsx`, `src/Components/PlantCard.jsx`, `src/Components/Loading.jsx`, `src/Components/ScrollToTop.jsx`
- **Home Sections:** `src/Components/HeroSection.jsx`, `src/Components/CategoryShowcase.jsx`, `src/Components/IndoorPlants.jsx`, `src/Components/PlantFinderQuiz.jsx`, `src/Components/PlantOfTheWeek.jsx`, `src/Components/PlantExpert.jsx`, `src/Components/PlantCare.jsx`, `src/Components/TestimonialsSection.jsx`, `src/Components/NewsletterBand.jsx`
- **Pages:** `src/Pages/Home.jsx`, `src/Pages/Plants.jsx`, `src/Pages/PlantDetails.jsx`, `src/Pages/Checkout.jsx`, `src/Pages/ConsultationForm.jsx`, `src/Pages/PlantCareHub.jsx`, `src/Pages/Wishlist.jsx`, `src/Pages/MyProfile.jsx`, `src/Pages/Login.jsx`, `src/Pages/Register.jsx`, `src/Pages/ForgetPass.jsx`, `src/Pages/About.jsx`, `src/Pages/Contact.jsx`, `src/Pages/Privacy.jsx`, `src/Pages/NotFound.jsx`

---

### Task 1: Design System Foundation, Fonts & `PRODUCT.md`

**Files:**
- Modify: `index.html`
- Modify: `src/index.css`
- Create: `PRODUCT.md`

**Interfaces:**
- Produces CSS custom properties `--gn-canvas`, `--gn-surface`, `--gn-surface-subtle`, `--gn-forest`, `--gn-spruce`, `--gn-eucalyptus`, `--gn-terracotta`, `--gn-terracotta-hover`, `--gn-ink`, `--gn-ink-muted`, `--gn-border`, `--gn-gold`, `--gn-error` and Tailwind `@theme` utilities `font-display` (`Spectral`), `font-sans` (`Manrope`), plus `.tabular-nums` and `.gn-focus-ring`.

- [ ] **Step 1: Update `index.html`**
  Load Google Fonts (`Spectral:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500` and `Manrope:wght@400;500;600;700`), set page title to `GreenNest — Indoor Plants & Botanical Care`, and add meta description and theme-color `#123524`.

- [ ] **Step 2: Replace `src/index.css` with Tailwind v4 `@theme` + Fixed Semantic Tokens**
  Remove DaisyUI `@plugin "daisyui"` conflict overrides. Define all `--gn-*` tokens in `:root`, map them in `@theme` (`--color-gn-canvas`, `--color-gn-surface`, `--color-gn-surface-subtle`, `--color-gn-forest`, `--color-gn-spruce`, `--color-gn-eucalyptus`, `--color-gn-terracotta`, `--color-gn-terracotta-hover`, `--color-gn-ink`, `--color-gn-ink-muted`, `--color-gn-border`, `--color-gn-gold`, `--color-gn-error`, `--font-display`, `--font-sans`), style `body`, `::selection`, `:focus-visible`, custom scrollbar, smooth scroll, and `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 3: Create `PRODUCT.md`**
  Write Impeccable-compliant `PRODUCT.md` (`<!-- impeccable:product-schema 1 -->`, `## Platform` = `web`, Users, Product Purpose, Positioning, Operating Context, Capabilities and Constraints, Brand Commitments, Evidence on Hand, Product Principles, Accessibility & Inclusion) reflecting confirmed product truth only.

- [ ] **Step 4: Verify CSS builds cleanly**
  Run: `npm run build`
  Expected: Vite build exits with code 0 and zero CSS warnings.

---

### Task 2: Curated Botanical Data, Pricing Logic & Persistence Service (TDD)

**Files:**
- Create: `src/data/plants.js`
- Modify: `public/plants.json`
- Create: `src/data/experts.js`
- Modify: `public/expert.json`
- Create: `src/data/careGuides.js`
- Create: `src/data/testimonials.js`
- Create: `src/utils/pricing.js`
- Create: `src/services/storageService.js`
- Create: `tests/domain.test.mjs`

**Interfaces:**
- Produces `PLANTS`, `PLANT_CATEGORIES`, `POT_SIZES`, `POT_FINISHES`, `getPlantById(id)` from `src/data/plants.js`.
- Produces `EXPERTS`, `SESSION_TYPES`, `getExpertBySlug(slug)` from `src/data/experts.js`.
- Produces `CARE_PILLARS`, `DIAGNOSTIC_SYMPTOMS` from `src/data/careGuides.js`.
- Produces `TESTIMONIALS` from `src/data/testimonials.js`.
- Produces `getVariantPrice(basePrice, potSizeId)`, `validatePromoCode(code, subtotal)`, `calculateOrderTotals({ subtotal, deliveryMethod, promoCode })`, `formatCurrency(amount)` from `src/utils/pricing.js`.
- Produces `loadUserState(namespace, storage?)`, `saveUserState(namespace, state, storage?)`, `mergeGuestIntoUserState(guestState, userState)` from `src/services/storageService.js`.

- [ ] **Step 1: Write failing unit tests in `tests/domain.test.mjs`**
  Test:
  - `getVariantPrice(18, "sm")` returns `18`; `getVariantPrice(18, "md")` returns `26` (`+8`); `getVariantPrice(18, "lg")` returns `38` (`+20`).
  - `validatePromoCode(" green10 ", 100)` returns `{ valid: true, code: "GREEN10", discount: 10, label: "10% off" }`; `WELCOME15` gives 15% off; `"INVALID"` returns `{ valid: false, discount: 0, error: ... }`.
  - `calculateOrderTotals` applies free standard shipping at `subtotal >= 50`, `$8` standard shipping under `$50`, `$16` express shipping, and clamps total `>= 0`.
  - `loadUserState` recovers gracefully from malformed JSON in storage without throwing.
  - `mergeGuestIntoUserState` merges duplicate cart items (`plantId + potSize + potColor`) by summing quantities (capped at `maxStock` when provided), deduplicates wishlist IDs, orders by `id`, and consultations by `id`.
  - All 16 plants in `PLANTS` have unique `plantId` (including legacy IDs 1–6), positive `price`, valid `careLevel`, `light`, `petSafe` boolean, and complete `careGuide`; all 4 `EXPERTS` have unique `id` and `slug`.

- [ ] **Step 2: Run tests to confirm they fail**
  Run: `node --test tests/domain.test.mjs`
  Expected: FAIL (modules do not exist yet).

- [ ] **Step 3: Implement `src/data/plants.js`, `src/data/experts.js`, `src/data/careGuides.js`, `src/data/testimonials.js` and sync `public/plants.json` & `public/expert.json`**
  Populate 16 curated indoor plants (IDs 1–6 preserving Snake Plant, Peace Lily, ZZ Plant, Aloe Vera, Rubber Plant, Pothos, plus 10 rich botanical varieties) with reliable high-res photography, full care specs, and initial reviews. Populate 4 original fictional botanist personas (Dr. Maya Lin, Mateo Alvarez, Clara Osei, Hannah Lindqvist) with verified royalty-free portraits. Populate 5 care pillars, 6 interactive diagnostic symptoms, and curated demo testimonials.

- [ ] **Step 4: Implement `src/utils/pricing.js` and `src/services/storageService.js`**
  Implement exact exported signatures using pure functions and safe `localStorage` access with injectable storage parameter for testing.

- [ ] **Step 5: Run unit tests to verify they pass**
  Run: `node --test tests/domain.test.mjs`
  Expected: All tests PASS with exit code 0.

---

### Task 3: Dual-Mode Auth, StoreProvider & Global App Shell

**Files:**
- Modify: `src/Firebase/firebase.config.js`
- Modify: `src/Provider/AuthProvider.jsx`
- Create: `src/Provider/StoreProvider.jsx`
- Modify: `src/Provider/PrivateRoute.jsx`
- Modify: `src/Root/RootLayout.jsx`
- Modify: `src/Root/AuthLayout.jsx`
- Create: `src/Components/ScrollToTop.jsx`
- Create: `src/Components/PlantImage.jsx`
- Create: `src/Components/PlantCard.jsx`
- Create: `src/Components/CartDrawer.jsx`
- Create: `src/Components/ExpertProfileModal.jsx`
- Modify: `src/Components/Navbar.jsx`
- Modify: `src/Components/Footer.jsx`
- Modify: `src/Components/Loading.jsx`
- Modify: `src/main.jsx`

**Interfaces:**
- Consumes `PLANTS`, `POT_SIZES`, `POT_FINISHES`, `EXPERTS`, `pricing.js`, `storageService.js`.
- Produces `AuthContext` (`user`, `isDemoUser`, `authAvailable`, `loading`, `createUser`, `signIn`, `signInDemo`, `handleGoogleSignIn`, `logOut`, `updateUser`, `resetPassword`).
- Produces `StoreContext` (`cartItems`, `cartCount`, `cartSubtotal`, `isCartOpen`, `openCart`, `closeCart`, `addToCart`, `updateQuantity`, `removeFromCart`, `clearCart`, `wishlistIds`, `toggleWishlist`, `isWishlisted`, `orders`, `placeOrder`, `consultations`, `bookConsultation`, `cancelConsultation`, `getReviewsForPlant`, `addPlantReview`, `activeExpert`, `openExpertModal`, `closeExpertModal`).

- [ ] **Step 1: Harden `src/Firebase/firebase.config.js` and `src/Provider/AuthProvider.jsx`**
  Safely check `import.meta.env.VITE_apiKey`; only call `initializeApp` / `getAuth` when configured so missing env vars never crash. Fix case-sensitive import (`../Firebase/firebase.config`). Implement `signInDemo()` backed by `localStorage` (`gn_demo_user`) alongside full Firebase Auth email/password, Google OAuth, profile update, and `resetPassword(email)`.

- [ ] **Step 2: Create `src/Provider/StoreProvider.jsx`**
  Connect `StoreProvider` to `AuthContext`. Namespace storage by `user?.uid || "guest"`. When `user` transitions from `null` to authenticated, call `mergeGuestIntoUserState` and persist under `user.uid`, then clear the guest buffer. Expose full Cart, Wishlist, Orders, Consultations, Reviews, and ExpertModal APIs with toast confirmations.

- [ ] **Step 3: Build resilient UI primitives (`PlantImage.jsx`, `PlantCard.jsx`, `Loading.jsx`, `ScrollToTop.jsx`)**
  - `PlantImage`: renders `<img>` with lazy loading and an `onError` botanical SVG/local asset fallback so broken URLs never show broken image icons.
  - `PlantCard`: crisp white card (`border-gn-border`), `4:5` image frame, single subtle badge (e.g. `Pet Safe` or `Best Seller`), wishlist heart button (`aria-label`), plant name (`Spectral`), botanical subtitle, rating (`tabular-nums`), price (`tabular-nums`), and 1-click `Add to Cart` terracotta CTA + link to `/plants/:id`.

- [ ] **Step 4: Build `Navbar.jsx`, `Footer.jsx`, `CartDrawer.jsx`, `ExpertProfileModal.jsx`, and `RootLayout.jsx`**
  - `Navbar`: Deep Forest `#123524` sticky top bar, GreenNest mark + wordmark, clear nav links (`Home`, `Shop Plants`, `Care Hub`, `Consultations`), Wishlist heart icon with count badge (`/wishlist`), Cart bag button with live count badge (opens `CartDrawer`), Account menu / Login button, and responsive mobile drawer (Escape + backdrop close).
  - `CartDrawer`: Accessible slide-over drawer with line items (pot size & finish label), quantity steppers, free-shipping progress bar (`$50` threshold), subtotal, and `Proceed to Checkout` CTA (`/checkout`).
  - `ExpertProfileModal`: Accessible modal displaying botanist bio, specialties, rating, sessions completed, availability, and direct `Book Session with [Name]` CTA (`/consultation?expert=<slug>`).
  - `Footer`: Deep Forest `#123524` anchored footer with working `<Link>` navigation to `/plants`, `/care`, `/consultation`, `/about`, `/contact`, `/privacy`, and newsletter note.
  - `RootLayout` & `AuthLayout`: Fix `useNavigation()` + `Loading` import; wrap app in `<MotionConfig reducedMotion="user">` in `src/main.jsx` with `AuthProvider` → `StoreProvider` → `RouterProvider`.

- [ ] **Step 5: Verify build & lint**
  Run: `npm run build`
  Expected: Compiles cleanly with zero errors.

---

### Task 4: Flagship Home Page & Interactive Plant Finder Quiz

**Files:**
- Create: `src/Components/HeroSection.jsx`
- Create: `src/Components/CategoryShowcase.jsx`
- Modify: `src/Components/IndoorPlants.jsx`
- Create: `src/Components/PlantFinderQuiz.jsx`
- Modify: `src/Components/PlantOfTheWeek.jsx`
- Modify: `src/Components/PlantExpert.jsx`
- Modify: `src/Components/PlantCare.jsx`
- Create: `src/Components/TestimonialsSection.jsx`
- Create: `src/Components/NewsletterBand.jsx`
- Modify: `src/Pages/Home.jsx`

**Interfaces:**
- Consumes `PLANTS`, `PLANT_CATEGORIES`, `EXPERTS`, `CARE_PILLARS`, `TESTIMONIALS`, `PlantCard`, `PlantImage`, `StoreContext`.

- [ ] **Step 1: Build `HeroSection.jsx` (replacing generic `Slider.jsx`)**
  Asymmetric editorial flagship hero on Warm Limestone `#F5F2EB` canvas: bold `Spectral` headline (no kicker above it), concise value proposition, primary Terracotta CTA (`Shop Indoor Plants` → `/plants`) + secondary Forest outline CTA (`Book a Botanist` → `/consultation`), curated botanical photograph composition with subtle plant care spec tag, and a grounded Deep Forest `#123524` 4-item trust strip underneath (30-Day Healthy Arrival Guarantee, Nursery-Direct Sourcing, Plastic-Free Packaging, Free Botanist Support).

- [ ] **Step 2: Build `CategoryShowcase.jsx` and upgrade `IndoorPlants.jsx`**
  - `CategoryShowcase`: 4 curated shop entry tiles (Low-Light Hardy, Pet-Safe Sanctuary, Air Purifiers, Statement Foliage) linking directly to `/plants?category=...` or `/plants?petSafe=true`.
  - `IndoorPlants`: Top-rated 6 featured plants rendered with `PlantCard`, clean heading, and "Explore all 16 plants →" link to `/plants`.

- [ ] **Step 3: Build interactive `PlantFinderQuiz.jsx` (Signature Home Feature)**
  3-step interactive matcher on a Soft Eucalyptus `#E2EDE6` / white split band:
  - Step 1: Natural light in your room (`Low / Shaded`, `Bright Indirect`, `Direct Sun`).
  - Step 2: Care experience (`Beginner / Forgetful`, `Balanced Routine`, `Enthusiast`).
  - Step 3: Pets at home (`Yes — Pet-Safe Only`, `No Pets`).
  Computes top 3 matching plants from `PLANTS` with match reasons, live `Add to Cart`, `View Details`, and `Retake Quiz`.

- [ ] **Step 4: Upgrade `PlantOfTheWeek.jsx`, `PlantExpert.jsx`, `PlantCare.jsx` & add `TestimonialsSection.jsx`, `NewsletterBand.jsx`**
  - `PlantOfTheWeek`: Editorial split feature for Aloe Vera (`plantId: 4`) with real `Add to Cart` button (wired to `StoreContext`), `View Full Details` link (`/plants/4`), and quick care badges.
  - `PlantExpert`: 4 original botanists (`EXPERTS`) with proper `key={expert.id}`, clickable card opening `ExpertProfileModal`, and direct `Book Session` link (`/consultation?expert=<slug>`).
  - `PlantCare`: Calm 3-pillar editorial preview linking to `/care` (full Care & Diagnostic Hub).
  - `TestimonialsSection`: 3 grounded customer stories with verified plant purchase tag.
  - `NewsletterBand`: Deep Forest `#123524` band with validated email signup + toast confirmation (`GREEN10` welcome code revealed on submit).
  - Assemble all sections in `src/Pages/Home.jsx` with disciplined color-block rhythm.

- [ ] **Step 5: Verify build**
  Run: `npm run build`
  Expected: Succeeds with zero errors.

---

### Task 5: Complete Plant Shop Catalog (`/plants`) & Public Plant Details (`/plants/:id`)

**Files:**
- Modify: `src/Pages/Plants.jsx`
- Modify: `src/Pages/PlantDetails.jsx`

**Interfaces:**
- Consumes `PLANTS`, `PLANT_CATEGORIES`, `POT_SIZES`, `POT_FINISHES`, `getPlantById`, `getVariantPrice`, `PlantCard`, `PlantImage`, `StoreContext`, `AuthContext`.
- URL Query Param Sync on `/plants`: reads initial `?category=`, `?light=`, `?petSafe=`, `?q=` so CategoryShowcase links pre-filter immediately.

- [ ] **Step 1: Replace "COMING SOON" in `src/Pages/Plants.jsx` with full Shop Catalog**
  - Top catalog header with live search input, sort dropdown (`Featured`, `Price: Low to High`, `Price: High to Low`, `Top Rated`), and live result count.
  - Filter bar / collapsible mobile filter drawer: Category pills, Care Level (`All`, `Easy`, `Moderate`, `Expert`), Light (`All`, `Low Light`, `Bright Indirect`, `Direct Sun`), Pet-Safe Only switch, Max Price selector.
  - Active filter chips with individual remove & `Clear all filters` action, plus thoughtful empty-state recovery when no plants match.

- [ ] **Step 2: Rebuild `src/Pages/PlantDetails.jsx` as a Public Conversion-Ready Product Page**
  - Lookup via `getPlantById(id)`; if missing, render a clean "Plant not found" state with link to `/plants`.
  - Breadcrumb (`Home / Plants / [Plant Name]`).
  - Left column: Large high-res `PlantImage` with subtle stock badge and nursery provider badge.
  - Right column: Plant name (`Spectral`), botanical name, star rating + review count, live dynamic price (`getVariantPrice(plant.price, selectedSize)` in `tabular-nums`), concise description, **Pot Size selector** (`4" Nursery`, `6" Classic (+$8)`, `8" Statement (+$20)`), **Ceramic Pot Finish selector** (`Terracotta`, `Matte Chalk`, `Sage Glaze`), Quantity stepper (bounded `1..availableStock`), primary Terracotta `Add to Cart` CTA, Wishlist button, and `Book Care Consultation for this Plant` link (`/consultation?plant=<plantId>`).
  - Below the fold: 4-metric Care Overview strip (Light, Watering, Humidity, Pet Safety), tabbed/structured Care & Repotting Guide (`Watering`, `Sunlight`, `Soil & Repotting`, `Fertilizing`), Customer Reviews section (existing reviews + inline review form for signed-in users, or sign-in prompt for guests), and 3 Related Plants (`PlantCard`).

- [ ] **Step 3: Verify build**
  Run: `npm run build`
  Expected: Succeeds with zero errors.

---

### Task 6: Checkout (`/checkout`), Consultation (`/consultation`) & Plant Care Hub (`/care`)

**Files:**
- Create: `src/Pages/Checkout.jsx`
- Modify: `src/Pages/ConsultationForm.jsx`
- Create: `src/Pages/PlantCareHub.jsx`

**Interfaces:**
- Consumes `StoreContext`, `AuthContext`, `EXPERTS`, `SESSION_TYPES`, `PLANTS`, `CARE_PILLARS`, `DIAGNOSTIC_SYMPTOMS`, `pricing.js`.

- [ ] **Step 1: Create `src/Pages/Checkout.jsx`**
  - If cart is empty (and no completed order receipt in local state), show empty-cart state with CTA to `/plants`.
  - Two-column layout:
    - Left: Shipping form (Full Name, Email, Phone, Street Address, City, Postal Code — pre-filled with `user.displayName` & `user.email` if signed in), Delivery Speed radio cards (`Standard` free over `$50` / `$8`, `Express 2-Day` `$16`), Demo Payment tabs (`Card`, `Mobile Wallet`, `Cash on Delivery`) clearly labeled as demo-safe checkout.
    - Right: Sticky Order Summary listing items, variant labels, Promo Code input (`GREEN10`, `WELCOME15`) with live validation & applied chip, Subtotal / Discount / Shipping / Total (`tabular-nums`).
  - Submit validates required fields, calls `placeOrder(...)`, clears cart, and displays a complete **Order Confirmation Receipt** (Order ID `GN-YYYY-XXXX`, itemized summary, estimated delivery date, "View Order in Profile" if signed in or "Sign in to save order history" for guests, and "Continue Shopping").

- [ ] **Step 2: Upgrade `src/Pages/ConsultationForm.jsx`**
  - Pre-selects expert from `?expert=` and plant from `?plant=` query params; auto-fills name & email if signed in.
  - Semantic `<form onSubmit={...}>` with accessible labels & inline error messages:
    - Choose Botanist (interactive cards showing specialty & next availability).
    - Choose Session Type (`Quick Care Check 20m — Free`, `Plant Rescue Diagnosis 30m — $19`, `Home Styling Session 45m — $29`).
    - Select Date (next 14 days) & Time Slot (`10:00 AM`, `11:30 AM`, `2:00 PM`, `4:00 PM`, `6:00 PM`).
    - Optional Plant selector + Concern/Notes textarea + Name & Email.
  - Sticky right-hand Booking Summary card.
  - On submit: saves via `bookConsultation(...)`, opens Confirmation Modal with Booking Reference ID, summary details, and button to view in `/profile` (or continue).

- [ ] **Step 3: Create `src/Pages/PlantCareHub.jsx` (`/care`)**
  - Interactive **Plant Problem Diagnostic Tool**: clickable symptom tabs/chips (`Yellowing Leaves`, `Brown Crispy Tips`, `Drooping Stems`, `White Fuzz / Pests`, `Leggy / Slow Growth`, `Moldy Soil`) revealing likely causes, step-by-step recovery checklist, and direct button to book a `Plant Rescue Diagnosis` consultation.
  - **Essential Care Pillars** section (Watering, Light, Soil & Repotting, Fertilizing, Humidity) with actionable rules and seasonal tips.

- [ ] **Step 4: Verify build**
  Run: `npm run build`
  Expected: Succeeds with zero errors.

---

### Task 7: Account Dashboard (`/profile`), Wishlist (`/wishlist`), Auth Suite, Supporting Pages & Router

**Files:**
- Modify: `src/Pages/MyProfile.jsx`
- Create: `src/Pages/Wishlist.jsx`
- Modify: `src/Pages/Login.jsx`
- Modify: `src/Pages/Register.jsx`
- Modify: `src/Pages/ForgetPass.jsx`
- Create: `src/Pages/About.jsx`
- Create: `src/Pages/Contact.jsx`
- Create: `src/Pages/Privacy.jsx`
- Create: `src/Pages/NotFound.jsx`
- Modify: `src/Routes/Router.jsx`

**Interfaces:**
- Consumes `AuthContext`, `StoreContext`, `PLANTS`, `PlantCard`, `PrivateRoute`, `RootLayout`.

- [ ] **Step 1: Upgrade `src/Pages/MyProfile.jsx` into 4-Tab User Dashboard (protected by `PrivateRoute`)**
  - Clean account header with avatar (fallback initials/icon), displayName, email, subtle "Demo Mode" pill when `isDemoUser`, and Sign Out button.
  - 4 accessible tabs:
    1. **Profile & Preferences:** edit Display Name and Photo URL with real feedback toast.
    2. **My Orders (`orders.length`):** order cards with Order ID, date, status badge, item list, total (`tabular-nums`), empty state CTA to `/plants`.
    3. **My Consultations (`consultations.length`):** booked session cards with expert, date/time, session type, notes, cancel button, empty state CTA to `/consultation`.
    4. **Saved Wishlist (`wishlistIds.length`):** grid of saved plants with 1-click Move to Cart or Remove.

- [ ] **Step 2: Create `src/Pages/Wishlist.jsx` (`/wishlist`)**
  Public page accessible from the Navbar heart icon for both guests and signed-in users. Renders saved plants via `PlantCard` with "Move all to Cart" convenience action, guest sync notice banner, and clean empty state.

- [ ] **Step 3: Upgrade Auth Suite (`Login.jsx`, `Register.jsx`, `ForgetPass.jsx`)**
  - Split editorial layout (botanical photo + brand quote on desktop, clean white card on Warm Limestone canvas).
  - Fix Google Sign-In buttons (`type="button"`), handle Firebase v12 `auth/invalid-credential` error cleanly, add **"Continue with Demo Account"** button for instant frictionless exploration.
  - `Register`: inline password requirement checklist (6+ chars, uppercase, lowercase), optional Photo URL (uses clean default if omitted).
  - `ForgetPass`: fix case-sensitive import (`../Firebase/firebase.config`), clean in-page confirmation message instead of forced `window.open`.

- [ ] **Step 4: Create Supporting Pages (`About.jsx`, `Contact.jsx`, `Privacy.jsx`, `NotFound.jsx`) & update `src/Routes/Router.jsx`**
  - Wire every route inside `RootLayout` so Navbar, Footer, CartDrawer, ExpertProfileModal, and ScrollToTop work uniformly everywhere:
    `/`, `/plants`, `/plants/:id`, `/plantDetails/:id`, `/care`, `/consultation`, `/checkout`, `/wishlist`, `/profile` (wrapped in `PrivateRoute`), `/about`, `/contact`, `/privacy`, `/auth/login`, `/auth/register`, `/forgetPass/:email?`, and `*` (`NotFound`).

- [ ] **Step 5: Verify build & lint**
  Run: `npm run lint; npm run build`
  Expected: Both exit with code 0.

---

### Task 8: Production Documentation (`DESIGN.md`, `README.md`) & End-to-End Visual/Functional Verification

**Files:**
- Create: `DESIGN.md`
- Modify: `README.md`

**Interfaces:**
- Verifies all routes, responsive breakpoints, contrast, craft-floor compliance, tests, lint, and production bundle.

- [ ] **Step 1: Author `DESIGN.md` and rewrite `README.md`**
  - `DESIGN.md`: Complete token-bearing design system document (Visual Theme, Segmented 60/30/10 Psychology Palette with hexes & contrast ratios, Spectral + Manrope Typography scale, Component patterns, Motion grammar, Accessibility contract).
  - `README.md`: Commercial-grade project documentation (Overview, Key Features, Live Demo Mode vs Firebase Setup, Tech Stack, Project Structure, Scripts, Promo Codes, Deployment guide for Vercel/Netlify/Firebase).

- [ ] **Step 2: Run full automated verification suite**
  Run: `node --test tests/domain.test.mjs; npm run lint; npm run build`
  Expected: All unit tests PASS, ESLint exits 0 with zero errors, Vite production build exits 0.

- [ ] **Step 3: Live browser verification (Desktop `1440px` & Mobile `375px`)**
  Verify in the live Chrome browser (`http://localhost:5173`):
  - Home page visual craft, zero broken images, Plant Finder Quiz flow, Expert modal.
  - `/plants` search, filters, sort.
  - `/plants/1` pot size & finish variant pricing → Add to Cart → Cart Drawer → `/checkout` with `GREEN10` → Order Confirmation Receipt.
  - `/care` symptom diagnostic interaction.
  - `/consultation` booking flow + confirmation.
  - Demo Account login → `/profile` showing the merged order, consultation, and wishlist.
  - Mobile (`375px`) responsive layout with zero horizontal scroll.
  Fix any visual or functional issues discovered, then re-verify `npm run lint` and `npm run build`.
