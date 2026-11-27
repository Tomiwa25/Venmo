---
name: 21st-dev
description: >-
  Modern UI design system and component architecture inspired by 21st.dev. Use when designing,
  crafting, or polishing modern, minimalist, luxury UI components, design tokens, interactive micro-interactions,
  and accessible UI elements.
---

# 21st.dev Component & Design System Skill

A guide to crafting high-aesthetic, minimalist, and responsive user interfaces inspired by the 21st.dev design registry.

## Design Philosophy

- **Modern Minimalism**: Clean geometry, generous whitespace, disciplined color palettes, and quiet elegance.
- **Micro-Interactions**: Subtle hover states, smooth transitions (200ms–400ms cubic-bezier), and tactile feedback.
- **Fluid Typography**: Dynamic sizing using CSS `clamp()` for perfect rendering across all viewport widths.
- **Atmospheric Depth**: Glassmorphism (`backdrop-filter: blur()`), subtle drop shadows (`#0000001a`), and warm borders (`#ffffff20` or `#00000010`).
- **Accessible by Default**: Keyboard navigable, high contrast, focus-visible outlines, and semantic HTML structure.

## Core Component Patterns

1. **Interactive Configurator / Studio**:
   - Clean split view: interactive preview on one side, modular option chips/selectors on the other.
   - Immediate visual feedback on selection changes.
   - Detailed price and specification summary.

2. **Deconstruction / Provenance Timeline**:
   - Step-by-step interactive scrubber with forward and reverse navigation.
   - Rich technical annotations, artisan quotes, and material origins.
   - Synchronized visual transformations.

3. **Floating Glass Pill Nav & Drawers**:
   - Blurred translucent backdrop, sticky placement, smooth sliding drawers with backdrop focus trap.

4. **Product Cards & Badges**:
   - Clean aspect ratios, smooth image zoom on hover, discreet tags, and elegant call-to-actions.
