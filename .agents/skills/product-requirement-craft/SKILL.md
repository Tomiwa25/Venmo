---
name: product-requirement-craft
description: >-
  Interactive product requirements crafting methodology. Use when defining, scoping,
  and structuring product requirements, authoring Problem Framing documents, Solution
  Requirements Documents (SRD), and Product Requirements Documents (PRD), scoring completeness
  with traffic lights (🟢🟡🔴), and conducting multi-role cross-functional reviews (Product, Design, Engineering).
---

# Product Requirement Craft

A structured, iterative methodology to discover, define, and document product requirements with precision.

## The 3-Tier Document Chain

1. **Problem Framing (Why do this?)**
   - Core problem statement and user pain points
   - User archetypes and behavioral triggers
   - Business opportunity and success metrics (North Star)
   - Non-goals and explicit anti-patterns

2. **Solution Requirements Document - SRD (What direction?)**
   - Solution hypotheses and architectural constraints
   - Core user flows and capability boundaries
   - Trade-off evaluations and design tenets
   - Milestone phasing (MVP vs. Next iterations)

3. **Product Requirements Document - PRD (How exactly?)**
   - Comprehensive functional specifications
   - Detailed user stories with strict acceptance criteria (Given-When-Then)
   - Edge cases, error handling, and empty/offline states
   - Data models, state management, and telemetry/event specs

## Interactive Dialogue & Questioning Layers

Never generate a PRD from a shallow prompt without probing these three core layers:
- **Layer 1: Problem & User Context**: Who is this for? What is broken today? What happens if we do nothing?
- **Layer 2: Solution & Functional Boundaries**: What are the essential interactions? What must be explicitly out of scope?
- **Layer 3: Quality & Success Criteria**: How do we measure delight and technical stability? What are latency, accessibility, and fidelity bars?

## Traffic-Light Completeness Scoring

Evaluate context before finalizing documentation:
- 🔴 **Red (Incomplete)**: Vague target user, ambiguous deliverables, no constraints defined. Stop and probe.
- 🟡 **Yellow (Draftable)**: High-level features clear, but edge cases, visual tokens, or error states missing.
- 🟢 **Green (Production-Ready)**: Full clarity on inputs, user flows, edge cases, responsive behaviors, and technical boundaries.

## Multi-Role Post-Generation Review

Review all specifications through three distinct lenses:
- **Product Lens**: Does this deliver tangible user value? Are the priorities sound?
- **Design Lens**: Is the visual hierarchy, micro-interaction palette, and user delight well-articulated?
- **Engineering Lens**: Is this technically feasible, performant, resilient to failure, and straightforward to test?
