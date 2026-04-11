# Design Brief

## Direction

Notes4study — premium education marketplace PWA for buying/selling study notes at ₹9–₹79 with trustworthy, professional UI optimized for light/dark modes. Installable on all browsers: Firefox, Chrome, Safari, Edge. Progressive enhancement for offline access.

## Tone

Refined minimalism with educational warmth — inspired by high-end SaaS (Linear, Stripe) prioritizing trust, clarity, and accessible learning. Modern, confident, zero generic AI aesthetics.

## Differentiation

Spacious card-based editorial layout with sparingly-used orange accent for CTAs; hero section features gradient-text headlines with animated accent line; trust signals (seller badges, ratings, verified checkmarks) embedded in every subject card. PWA-first design enables seamless installation across all browsers including Firefox.

## Color Palette

| Token      | OKLCH         | Role                     |
| ---------- | ------------- | ------------------------ |
| background | 0.99 0.004 260 | Light cream near-white   |
| foreground | 0.15 0.015 265 | Deep navy text           |
| card       | 1.0 0 0       | Pure white cards         |
| primary    | 0.45 0.18 265 | Deep indigo CTAs         |
| secondary  | 0.55 0.16 150 | Fresh green success      |
| accent     | 0.65 0.2 40   | Warm orange highlights   |
| muted      | 0.95 0.01 260 | Light neutral sections   |

## Typography

Display: Space Grotesk — modern, technical, clean geometry for headings and hero text. Hero sizes `text-6xl md:text-7xl lg:text-8xl` with bold weight and tight letter-spacing.
Body: Satoshi — warm, approachable, friendly readability for paragraphs and labels. Scale: h2 `text-3xl md:text-5xl`, label `text-sm font-semibold uppercase tracking-widest`, body `text-base md:text-lg`.
Mono: JetBrains Mono — for code, timers, and technical data display.

## Elevation & Depth

Subtle layered shadows: shadow-subtle (4px), shadow-card (12px), shadow-elevated (24px), shadow-hero (40px). Card-based grid with consistent 8px border-radius; spacious padding creates breathing room. Floating blur orbs in primary/secondary/accent colors add depth without distraction.

## Structural Zones

| Zone    | Background       | Border        | Notes                                    |
| ------- | ---------------- | ------------- | ---------------------------------------- |
| Header  | card (white)     | border-b      | Navigation, search, trust signals        |
| Content | background/muted | none          | Cards on white, alternating muted bg     |
| Footer  | muted (offset)   | border-t      | Trust signals, links, fine print         |

## Spacing & Rhythm

Section gaps 3rem (desktop)/2rem (mobile); content grouping via card grid with 1.5rem gaps; micro-spacing 0.5rem (xs), 1rem (sm), 1.5rem (md); comfortable whitespace prioritizes reading over density.

## Component Patterns

- Buttons: Primary (deep indigo bg, white text, hover scale 1.02), Secondary (outline), Accent (warm orange for limited CTAs)
- Cards: 8px radius, white bg, shadow-card on hover, clear subject/seller/price hierarchy
- Badges: green bg for "Verified", orange for "Featured", gray for standard

## Motion

Entrance: fade-in (300ms) + staggered card animations (0.1s delay increments) on page load. Hero text animates with scale-in from 0.95. Hover: button scale 1.02 + shadow-elevated, card lift (-4px) + shadow-hero. Decorative: float-slow (6s) for floating elements, glow-pulse (2s) for trust badges, spin-slow (8s) for loading states. All transitions use cubic-bezier(0.4, 0, 0.2, 1) for smooth feel.

## Constraints

No purple gradients or generic AI aesthetics; commitment to trust-driven color palette. Orange accent used sparingly (CTAs, highlights) — never dominant. Fully responsive: mobile-first design, cards stack 1-2-3 columns by breakpoint. Dark mode maintains same semantic token hierarchy with adjusted lightness/chroma. PWA-ready: manifest.json, service worker, meta tags for all browsers (Firefox, Chrome, Safari, Edge). Accessible: WCAG AA contrast, focus rings on all interactive elements, keyboard navigation throughout.

## Signature Detail

Orange accent sparingly placed on high-trust CTAs (Buy Now, Verify Seller) signals reliability and action — distinctive within education SaaS category. Gradient-text hero headlines with animated accent line create memorable first impression. Hero blur orbs add subtle depth without distraction. Trust badge pulse animation draws attention to seller verification. PWA install button positioned in header enables one-click app installation across all browsers.

## New Component Patterns (Wallet, Admin, Ratings, Legal)

- **Wallet**: Stat cards with rounded corners, orange accent on top-up buttons, transaction table with row hover lift, rupee symbol (₹) inline with amounts
- **Admin Dashboard**: Grid stat cards (users, notes, sales, commission), user/note tables with badge badges (verified/featured), commission rate input with green secondary focus
- **Ratings**: 5-star widget with orange filled state, review cards white bg with badge for verified-buyer status, average rating in large typography
- **Legal Pages**: Editorial serif headers, clean section navigation via sidebar, footer contact link to notes4study02@gmail.com, prose-friendly typography

## Utilities Added

| Utility            | Purpose                                       |
| ------------------ | --------------------------------------------- |
| stat-card          | Data cards with shadow + hover lift           |
| table-row          | Hover row highlighting, border dividers       |
| badge-verified     | Green secondary badge for verified users      |
| badge-featured     | Orange accent badge for featured content      |
| rating-star-filled | Orange star for ratings widget                |
| button-accent-sm   | Small orange CTA for quick actions             |
| legal-section      | Prose typography for policy pages             |
| rupee-symbol       | Inline ₹ currency symbol styling              |

## Trust Badge System

| Badge Type | Color | OKLCH | Usage |
|-----------|-------|-------|-------|
| Trusted Seller | Gold/Orange | 0.62 0.19 50 | Premium, high-reputation sellers |
| Verified Seller | Green | 0.55 0.16 150 | KYC-verified sellers |
| New Seller | Gray | 0.6 0.02 260 | First-time sellers (emerging trust) |

Badges include optional tooltip (`.badge-tooltip`) on hover with border and shadow-elevated.

## Countdown Timer Component

- **Normal state**: Orange circular badge (48×48px), bold mono MM:SS format
- **Warning state** (<60s): Red destructive color with pulse animation
- Classes: `.timer-badge`, `.timer-badge-warning`, `.timer-text`

## Dispute Timeline Component

Vertical timeline with semantic status nodes and date labels:

| Status | Color | OKLCH | Indicator |
|--------|-------|-------|-----------|
| Open | Blue | 0.45 0.18 265 | Primary dispute ongoing |
| Resolved | Green | 0.55 0.16 150 | Issue closed/refunded |
| Rejected | Red | 0.55 0.22 25 | Dispute dismissed |

Classes: `.timeline-container`, `.timeline-item`, `.timeline-node-*`, `.timeline-line`, `.timeline-date`, `.timeline-status`

## Razorpay Checkout Modal

Modal styling for payment gateway integration:

- Card-elevated shadow with modal backdrop fade
- Form groups with semantic inputs and buttons
- Primary CTA (Pay Now), secondary cancel button
- Classes: `.razorpay-modal`, `.razorpay-modal-content`, `.razorpay-button-pay`, `.razorpay-button-cancel`

## Pagination Controls

Button-based pagination with semantic states:

- **Active**: Primary background, white text
- **Inactive**: Muted background
- **Navigation (prev/next)**: Outlined style with hover lift
- Classes: `.pagination-container`, `.pagination-button`, `.pagination-button-active`, `.pagination-button-nav`

## AI Quality Score Indicator

Badge displaying 0–100 score with dynamic color gradient:

| Score Range | Color | OKLCH | Semantic |
|-------------|-------|-------|----------|
| 0–30 | Red | 0.55 0.22 25 | Low quality |
| 30–60 | Orange | 0.65 0.2 40 | Medium quality |
| 60–100 | Green | 0.55 0.16 150 | High quality |

## Progressive Web App (PWA) Support

**Manifest**: `/manifest.json` defines app name, icons, theme colors, start URL, display mode (standalone), and keyboard shortcuts for Marketplace and Wallet.

**Service Worker**: `/sw.js` handles offline caching, app shell, and network requests. Registered in `index.html` via `navigator.serviceWorker.register()`.

**Meta Tags**: viewport-fit=cover for notched devices, apple-mobile-web-app-capable, theme-color, apple-touch-icon links.

**Install Prompts**: Header shows PWA install button for Firefox, Chrome, Edge, Safari. Users can install as native app on mobile or desktop.

**Browser Support**: Chrome 51+, Firefox 55+, Safari 11.1+, Edge 79+. Graceful fallback for older browsers.

## Error Handling & Accessibility

**React 19 Patterns**: Error boundaries catch component errors without crashing app. Boundary fallback UI shows friendly error message with retry action.

**Form Validation**: Real-time validation with clear error messages inline. Focus restoration on error. ARIA labels on all inputs.

**Focus Management**: Tab order follows visual hierarchy. Focus rings visible on all interactive elements with 2px ring in primary color and 2px offset.

**Loading States**: Skeleton screens match card dimensions. Spinner animation (spin-slow) with aria-busy. Toast notifications for async operations.

**Color Contrast**: All text meets WCAG AA (4.5:1 for body, 3:1 for large text). Dark mode adjusts lightness for equal contrast.

16×16px circular badge with border, percentage text in mono bold. Classes: `.score-badge`, `.score-low`, `.score-mid`, `.score-high`, `.score-container`
