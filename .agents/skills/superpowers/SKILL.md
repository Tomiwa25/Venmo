---
name: superpowers
description: >-
  Agentic software development methodology from obra/superpowers. Use when establishing
  software engineering discipline: interactive brainstorming before coding, disciplined written plans,
  test-driven development (TDD), systematic debugging, and rigorous multi-angle verification.
---

# Superpowers: Disciplined Engineering Workflows

Incorporate rigorous software engineering practices into AI development loops.

## Core Tenets

1. **Think Before Coding**: Never write production code on ambiguous assumptions. Clarify intent, explore constraints, and brainstorm architectural options first.
2. **Written Implementation Plans**: Break complex features into sequenced, bite-sized tasks with verifiable completion criteria.
3. **Test & Verify Every Increment**: Verify each small change in isolation. Do not bundle multiple unverified edits.
4. **Self-Correction & Systematic Debugging**: When an error occurs, analyze root causes methodically rather than applying surface patches.
5. **Aesthetic & Engineering Integrity**: Maintain high standards for code clarity, accessibility, performance, and UI refinement.

## The Superpowers Loop

```text
[Brainstorm & Discover] 
         │
         ▼
  [Write Plan]
         │
         ▼
[Execute Increment] ◄──┐
         │             │
         ▼             │
 [Verify & Test] ──────┘
         │ (when passing)
         ▼
 [Review & Ship]
```

## Step Guidelines

- **Plan Writing**: Maintain an explicit checklist (`update_steps`) so progress is transparent.
- **Fail-Safe Execution**: Ensure changes work offline, with missing CDNs, or under constrained networks.
- **Defensive Design**: Guard against `null` references, sanitize state mutations, and persist data safely.
