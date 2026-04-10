# Design Brief

## Direction

Notes4study — premium education marketplace for buying/selling study notes at ₹9–₹99 with trustworthy, professional UI optimized for light/dark modes.

## Tone

Refined minimalism with educational warmth — inspired by high-end SaaS (Linear, Stripe) prioritizing trust, clarity, and accessible learning.

## Differentiation

Spacious card-based editorial layout with sparingly-used orange accent for CTAs; trust signals (seller badges, ratings, verified checkmarks) embedded in every subject card.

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

- Display: Space Grotesk — modern, technical, clean geometry for headings and hero text
- Body: Satoshi — warm, approachable, friendly readability for paragraphs and labels
- Scale: hero `text-5xl md:text-7xl font-bold`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold uppercase tracking-widest`, body `text-base md:text-lg`

## Elevation & Depth

Subtle layered shadows (shadow-subtle 4px, shadow-card 12px, shadow-elevated 24px) create gentle surface hierarchy; card-based grid with consistent 8px border-radius; spacious padding creates breathing room.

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

- Entrance: fade-in 300ms on page load, staggered card animations
- Hover: button scale 1.02 + shadow-elevated, card lift + shadow-card
- Decorative: none; focus on functional micro-interactions

## Constraints

- No purple gradients or generic AI aesthetics; commitment to trust-driven color palette
- Orange accent used sparingly (CTAs, highlights) — never dominant
- Fully responsive: mobile-first design, cards stack 1-2-3 columns by breakpoint
- Dark mode maintains same semantic token hierarchy with adjusted lightness/chroma

## Signature Detail

Orange accent sparingly placed on high-trust CTAs (Buy Now, Verify Seller) signals reliability and action — distinctive within education SaaS category without overwhelming the interface.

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
