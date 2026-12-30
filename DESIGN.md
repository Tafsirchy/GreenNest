# GreenNest Design System

## 1. Visual Theme & Atmosphere

GreenNest is a calm, editorial botanical flagship modeled on sunlit living spaces, kiln-fired terracotta pottery, and nursery-grade clarity. Surfaces alternate in a deliberate color-block rhythm: Deep Forest announcement ribbon → Frosted Warm Limestone sticky bar (`#F5F2EB/95`) → Warm Limestone canvas (`#F5F2EB`) → Crisp White content panels (`#FFFFFF`) → Soft Eucalyptus utility bands (`#E2EDE6`) → Warm Sand newsletter break (`#EAE5DA`) → Deep Botanical Forest footer bookend (`#123524`).

No dark-mode toggle is used; the theme is a **fixed, segmented 60 / 30 / 10 palette** engineered around human and e-commerce psychology:
- **60% Warm Limestone (`#F5F2EB`) & Pure Surface (`#FFFFFF`):** Eliminates sterile glare and frames living green photography naturally.
- **30% Deep Forest (`#123524`), Living Spruce (`#1D5239`), & Soft Eucalyptus (`#E2EDE6`):** Lowers visual stress, reinforces ecological credibility, and anchors navigation and brand trust.
- **Action Accent (10%):** Kiln Terracotta (`#B85632` / hover `#9B4425`) reserved strictly for singular focal CTAs (Hero primary, Plant of the Week, Newsletter, Cart badge, Checkout) with WCAG AA white-text contrast (`4.76:1` resting, `6.47:1` hover). Multi-card product grids use Deep Forest (`#123524`) action buttons so Terracotta conversion anchors stand out unmistakably.

## 2. Semantic Color Tokens (`src/app/globals.css`)

| Role | CSS Variable | Tailwind Token | Hex | Usage |
|---|---|---|---|---|
| Canvas | `--gn-canvas` | `bg-gn-canvas` | `#F5F2EB` | Primary page canvas, input backgrounds |
| Surface | `--gn-surface` | `bg-gn-surface` | `#FFFFFF` | Product cards, forms, modals, drawers |
| Surface Subtle | `--gn-surface-subtle` | `bg-gn-surface-subtle` | `#EAE5DA` | Image wells, disabled inputs |
| Brand Forest | `--gn-forest` | `bg-gn-forest` / `text-gn-forest` | `#123524` | Navbar, Footer, Trust strip, primary display headings |
| Brand Spruce | `--gn-spruce` | `bg-gn-spruce` / `text-gn-spruce` | `#1D5239` | Active filters, inline links, focus rings, care icons |
| Soft Wash | `--gn-eucalyptus` | `bg-gn-eucalyptus` | `#E2EDE6` | Pet-safe badges, quiz band, botanist callouts |
| Action CTA | `--gn-terracotta` | `bg-gn-terracotta` | `#B85632` | Primary commerce & booking CTAs, cart badge |
| Action Hover | `--gn-terracotta-hover` | `bg-gn-terracotta-hover` | `#9B4425` | Hover/press state for primary CTAs |
| Ink Primary | `--gn-ink` | `text-gn-ink` | `#16241C` | Primary body copy and card titles |
| Ink Muted | `--gn-ink-muted` | `text-gn-ink-muted` | `#4A5D52` | Descriptions, metadata, subtitles (`> 6.2:1`) |
| Border | `--gn-border` | `border-gn-border` | `#DDD7CA` | Card hairlines, dividers, input borders |
| Rating Gold | `--gn-gold` | `text-gn-gold` | `#9A6B16` | Star ratings exclusively |
| Error | `--gn-error` | `text-gn-error` | `#B91C1C` | Validation errors, destructive buttons |

## 3. Typography

- **Display / Headings (`--font-display`):** `Spectral` (400, 500, 600, 700, italic 400/500) — warm serif editorial voice with `text-wrap: balance`.
- **Body / UI (`--font-sans`):** `Manrope` (400, 500, 600, 700) — clean humanist sans-serif at `16px` base and `1.6` line-height.
- **Numerals:** All prices, quantities, ratings, dates, and stock counts enforce `.tabular-nums` (`font-variant-numeric: tabular-nums`).
- **Discipline:** No uppercase kicker/eyebrow labels above headings; no gradient text; body prose capped at `54–65ch`.

## 4. Component & Surface Conventions

- **Buttons:** Full-pill radius (`rounded-full`), minimum `42px–52px` touch height, decisive solid fills (`bg-gn-terracotta` for primary conversion, `bg-gn-forest` for secondary navigation/account actions).
- **Cards:** `rounded-2xl` / `rounded-3xl`, crisp `1px solid var(--gn-border)`, whisper-soft hover elevation (`0 14px 32px -16px rgba(18,53,36,0.2)`), zero nested cards.
- **Icons:** Exclusively `lucide-react` at consistent `1.75` stroke weight; zero emoji UI icons.
- **Overlays:** Slide-over `CartDrawer` and centered `ExpertProfileModal` support click-outside and `Escape` keyboard dismissal with exponential ease-out (`[0.22, 1, 0.36, 1]`).
- **Browser Surfaces:** Custom `::selection` (`#E2EDE6` / `#123524`), `2px solid #1D5239` `:focus-visible` outlines, custom scrollbars, and global `<MotionConfig reducedMotion="user">`.
