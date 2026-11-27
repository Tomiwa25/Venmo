---
name: ecc
description: >-
  Everything Code Check (ECC) verification and quality assurance loop. Use to exhaustively
  audit every hook and cranny of a web application: functional flows, DOM integrity, state persistence,
  responsive layout breakpoints (320px to 4K), keyboard navigation, offline/CDN resilience, and performance.
---

# ECC (Everything Code Check) Verification Loop

Comprehensive verification runbook to ensure zero regressions and robust engineering quality.

## The ECC Verification Checklist

### 1. Functional Integrity ("All Hooks & Crannies")
- [ ] Cart/Bag: Add, increment, decrement, remove, total calculation, empty state.
- [ ] Persistence: Does `localStorage` correctly restore state on full page reload without errors?
- [ ] Filtering: Does category filtering (All, Belts, Wallets) work correctly from navbar, cards, and filter chips?
- [ ] Modals & Drawers: Open, close, backdrop click, Escape key handling, focus trap inside modal.
- [ ] Interactive Selectors: All radio buttons, chips, sliders, and toggles update their corresponding preview and data attributes.

### 2. Layout & Responsiveness Breakpoints
- [ ] Mobile Portrait (320px - 440px): No horizontal overflow, readable typography, touch-friendly tap targets (minimum 44x44px).
- [ ] Mobile/Tablet Landscape (441px - 820px): Clean grid layouts, responsive padding and drawer sizing.
- [ ] Desktop & Ultrawide (1024px, 1440px, 1920px+): Constrained max-widths, crisp alignments, balanced whitespace.

### 3. Resilience & Graceful Degradation
- [ ] CDN Failure Check: If external scripts (Lenis, GSAP, Google Fonts) fail to load or are blocked, is all content visible and accessible?
- [ ] Reduced Motion: When `prefers-reduced-motion: reduce` is enabled, disable disruptive animations while keeping full functionality.
- [ ] Safe JS Execution: Wrap parsing and storage in defensive `try/catch` blocks; never crash on invalid stored data.

### 4. Accessibility & Semantics
- [ ] Valid semantic HTML5 landmarks (`header`, `main`, `section`, `aside`, `footer`, `nav`).
- [ ] `aria-expanded`, `aria-controls`, `aria-hidden`, and `aria-label` correctly synchronized with visual state.
- [ ] Keyboard focus indicator (`:focus-visible`) clear and high contrast.
