# VENMO — MASTER IMPLEMENTATION BRIEF

## 1. Project authority and corrections
The client is building VENMO **from scratch** as a **premium UNISEX BELTS AND WALLETS ONLY** e-commerce brand. The earlier conversation incorrectly framed VENMO as apparel. That interpretation has been **fully superseded**. Never feature clothing, hoodies, jackets, full-fit lookbooks, garment sizing, GSM cotton, dress silhouettes, or a men's-versus-women's shopping split. Products: belts and wallets only. Use gender-neutral styling and editorial imagery focused on products and their details.

## 2. User-approved creative direction
- Global look and feel: Awwwards-inspired contemporary luxury accessories house; editorial, restrained, visually premium, not a template-looking online shop.
- Position: modern luxury, functional sophistication, quiet confidence, timeless essentials.
- Wordmark: **VENMO** (brand supplied by user; legal/trademark clearance still necessary).
- Signature copy: **THE ART OF EVERYDAY LUXURY.**
- Supporting idea: **Refined belts. Timeless wallets. Thoughtfully designed accessories that define your presence.**
- Target: all genders, no unnecessary gender partitions.
- Palette: obsidian `#0B0B0B`; warm ivory `#F5F3EE`; rich espresso `#38271F`; champagne gold `#C6A77A`; ink `#111111`.
- Typeface direction: geometric editorial sans-serif (Manrope headings, DM Sans UI/body); fluid sizing via CSS `clamp()`.
- Photography direction: detailed leather-style textures, belts, buckles, wallet folds, stitching, edge finishing, overhead arrangements, directional studio light. **Do not promise genuine leather or other materials without supplier verification.**

## 3. Technology requirements
- **Vanilla semantic HTML5, modern CSS3, vanilla JavaScript**; do not introduce React/Next.js/Laravel, Tailwind, or Bootstrap unless the client later requests a migration.
- **Lenis** smooth inertia scrolling, **GSAP + ScrollTrigger** via CDN; synchronized via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(time => lenis.raf(time * 1000))`; `gsap.ticker.lagSmoothing(0)`.
- ScrollTrigger for parallax, staggered upward scroll entry, scroll-scrubbed word/character highlighting (`scrub: true`).
- Prefer transform and opacity for animation; note scrubbed text color is a deliberate exception and may trigger paint; profile and optimize mobile performance.
- Responsive layouts; respect `prefers-reduced-motion`; no stuck invisible elements when CDN fails.
- Use semantic headings, alt text for informative images, accessible controls, navigation, and focus management.

## 4. Homepage specification
1. Fixed frosted **floating pill navbar** at top center: brand, Collections, Shop, Our story, The details, bag counter, Shop essentials CTA; mobile menu.
2. **Full-viewport obsidian hero**: giant low-opacity VENMO watermark along bottom; high-contrast studio composition of a belt and wallet, subtle vertical scroll parallax; strong left-aligned headline and compact glassmorphic featured-item card lower-right.
3. **Warm-ivory split collections**: editorial eyebrow, bold headline/description/CTA on left; tall asymmetric rounded BELTS/WALLETS cards on right, scroll stagger reveal and hover zoom.
4. **Shop essentials**: editorial four-product starting grid with filtering (All / Belts / Wallets), working bag and quantity handling; these are prototypes until real catalog data supplied.
5. **Scroll-scrubbed brand manifesto**: oversized statement whose individual words change progressively from stone gray to ink-black, tied to scrolling, not timed animation.
6. **Campaign composition**: wide dark editorial photo/illustration beside a light atelier-note card.
7. **Details section**: asymmetric two-column design with three short quality/design concepts and large facts that are *verifiable design facts*, not made-up brand performance statistics.
8. **Dark final CTA** and clean footer.

## 5. Functional prototype currently implemented
- Single-page responsive website, desktop/tablet/mobile.
- Click categories to activate matching product filters; product button adds to bag.
- Accessible slide-out bag with quantity changes, totals in Nigerian naira and localStorage persistence.
- Checkout button is explicitly disabled and marked as unconnected.
- All artwork is local original SVG illustration, not final campaign photography.
- Optional internet connection enhances experience with web fonts and animation CDNs.

## 6. Work required before production
**Highest priority:** replace placeholders with the actual product catalog (SKU, variants, color, dimensions, belt sizes, prices, stock, product photos, descriptions, authenticity claims), and confirm brand assets (logo/wordmark, accurate photography), customer contact details, and domain.

**E-commerce:** select an appropriate backend/catalog and payment provider *after client confirmation*. Implement server-side price and stock checks, product pages, variants, quantity limits, persistent cart, checkout/payment integration, receipts, order creation, order tracking, shipping zones/rates, return/refund policy, privacy policy, terms, and secure staff inventory management. Do not store payment card data directly in browser/localStorage. Verify webhook signatures, idempotency and order/payment state transitions.

**Quality:** test 320px to desktop widths, real iOS Safari/Android Chrome, keyboard-only and reduced-motion mode, broken-CDN fallback, empty/error/slow-network states, CLS/LCP/INP performance, image optimization and lazy loading. Add meaningful alt text to real imagery, SEO metadata, analytics only with privacy consideration.

**Brand/legal:** verify the availability/legality of using VENMO (name may conflict with an established financial-services mark) before commercial launch. Do not assert exclusivity, 100% organic, artisan production, guaranteed durability or sustainability without proof.

## 7. Agent acceptance criteria
- The final site presents **only belts and wallets** and is unisex by default.
- Navbar remains legible above dark and light sections; functional mobile navigation.
- Smooth scroll and GSAP do not fight each other; scroll-reveal timing is responsive.
- Manifesto updates word-by-word with scroll progress, and all content remains readable with JavaScript animation unavailable.
- Filter and shopping bag work; totals update correctly and persist on refresh.
- No counterfeit functionality: real checkout only becomes enabled after an actual transactional integration is tested.
- No fabricated product specification, numerical brand statistic, or unsupported manufacturing claim.

## 8. Practical agent instruction
Use the files in this ZIP as the **source baseline**, not the superseded apparel starter. Preserve the approved creative direction, replace illustrative assets and placeholder inventory with verified VENMO data, then implement production e-commerce in stages without breaking the editorial browsing experience.
