# VENMO — Handcrafted Unisex Belts & Wallets

A contemporary, minimalist luxury atelier storefront crafted with semantic HTML5, modern CSS3, and resilient vanilla JavaScript. Inspired by Awwwards-caliber editorial design, quiet confidence, and radical material transparency.

---

## What Has Been Built & Installed

### 1. Global & Project Skills Integration
Synchronized both globally in `~/.gemini/config/skills/` and locally in `.agents/skills/`:
- **`product-requirement-craft`**: Structured document chain (Problem Framing $\rightarrow$ SRD $\rightarrow$ PRD), layered questioning, traffic-light completeness scoring, and multi-role reviews.
- **`superpowers`**: Disciplined software development methodology from obra/superpowers (brainstorming, writing plans, incremental verification, fail-safe architecture).
- **`21st-dev`**: 21st.dev luxury design system, fluid typography (`clamp()`), micro-interactions, atmospheric depth, and accessible component patterns.
- **`ecc`**: Everything Code Check comprehensive verification framework auditing all hooks and crannies (DOM integrity, broken links, accessibility, responsive breakpoints).
- **`stitch-loop`**: Google Labs Stitch design loop methodology (`SITE.md` constitution and iterative design sprints).

---

### 2. Core Added Features

#### ✦ Feature 1: The Bespoke Leather Customizer Studio (`#bespoke`)
An interactive configurator that allows individual clients to customize made-to-order unisex belts and wallets:
- **Silhouette Selector:** Seamless toggle between Custom Belt and Custom Wallet.
- **Tannery Materials:**
  - *Italian Buttero Full-Grain* (Conceria Walpier, smooth grain, rich patina)
  - *English Bridle Leather* (Sedgwick, wax-dressed equestrian grade)
  - *French Chèvre Sully* (Alran, textured goatskin, ultralight suppleness)
  - *Badalassi Carlo Pueblo* (Rustic matte grain with velvety nap)
- **Palette & Dyes:** Obsidian Noir (`#0b0b0b`), Espresso Roast (`#38271f`), Cognac Chestnut (`#7a4b2a`), Saddle Tan (`#9e6938`), and Forest Pine (`#253529`).
- **Hardware Finish:** Brushed Palladium Silver, Champagne Satin Gold, Matte Gunmetal Titanium, and Solid Antique Brass.
- **Saddle Stitching & Edge:** Tone-on-tone, French Ecru Linen, Champagne Gold, and Charcoal.
- **Monogram Debossing:** Up to 4 initials with choice of Blind Deboss, Gold Foil, or Silver Foil.
- **Live Dynamic Vector Preview:** Real-time SVG rendering responding instantaneously to material, color, buckle, and monogram selections.
- **Direct Shopping Bag Integration:** Calculates dynamic bespoke pricing and adds customized pieces to the bag with full specification breakdown.

#### ✦ Feature 2: Reverse Craft Provenance Journey (`#provenance`)
A bidirectional interactive deconstruction experience detailing handcrafted leather goods from finished object to raw Tuscan pit-tanned hide:
- **Bidirectional Exploration:**
  - *Reverse Deconstruction (5 $\rightarrow$ 1):* The Completed Object $\rightarrow$ Two-Needle Hand Saddle Stitching $\rightarrow$ Micro-Skiving & Heated Creasing $\rightarrow$ Spine-Aligned Pattern Cutting $\rightarrow$ Tuscan Pit Tanning.
  - *Forward Atelier Process (1 $\rightarrow$ 5):* Raw European Steer Sourcing $\rightarrow$ Finished Lifetime Conditioned Piece.
- **Interactive Stepper:** Clickable nodes, animated progress bar, deep artisan narratives, and custom vector illustrations for every stage.

#### ✦ Feature 3: Sourced Luxury Innovations
- **Interactive Patina Simulator (`#longevity`):** Interactive timeline scrubber (Day 1 $\rightarrow$ 6 Months $\rightarrow$ 2 Years $\rightarrow$ 10 Years) demonstrating how vegetable-tanned leather oxidizes and deepens over time.
- **Precision Belt & Wallet Fit Guide:** Interactive trouser-to-belt calculator (recommending a 2-inch sizing buffer for center-hole calibration).
- **Product Quick View Modal:** In-depth inspection modal showcasing leather weight, hardware alloy, stitch density (8 SPI), and care instructions.
- **Persistent Shopping Bag:** LocalStorage persistence supporting both standard catalog items and custom bespoke orders.

---

## Belt Photography Drop-in Guide

When you are ready to provide your real belt photography:
1. Place your belt image files in the `assets/` directory (e.g. `assets/belt-black.jpg`, `assets/belt-cognac.jpg`, etc.).
2. In `script.js`, update the `image` path in the `products` array:
   ```javascript
   {
     id: 'belt-01',
     name: 'The Classic Belt',
     image: 'assets/your-belt-photo.jpg',
     // ...
   }
   ```
3. All cards, modals, and bag previews will automatically use your photography with crisp responsive scaling!

---

## File Structure

```text
├── index.html                   # Master storefront markup
├── styles.css                   # Responsive luxury styling (SITE.md & 21st.dev tokens)
├── script.js                    # Bespoke studio, reverse provenance, bag persistence & GSAP
├── SITE.md                      # Stitch Loop Design Constitution
├── docs/
│   ├── AGENT_IMPLEMENTATION_BRIEF.md
│   └── PRD_BESPOKE_AND_REVERSE_CRAFT.md # product-requirement-craft PRD
├── assets/                      # Vector illustrations and craft stage artwork
└── .agents/skills/              # Workspace skills (product-requirement-craft, superpowers, 21st-dev, ecc, stitch-loop)
```
