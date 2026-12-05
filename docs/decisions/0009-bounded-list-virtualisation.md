# ADR 0009: Use bounded, dependency-free list virtualisation

- Status: Accepted
- Date: 2026-12-05

## Context

The product specification requires HomeOS to remain usable with 2,000 entities. The initial Phase 2 manager avoided excessive DOM work by truncating entity rows at 250 and group membership choices at 100, but that made later results inaccessible.

## Decision

HomeOS uses a shared fixed-height virtual list that renders the visible range plus four overscan rows. Entity management and virtual-group membership both retain their complete filtered collections while mounting only a bounded DOM window.

The implementation has no runtime dependency, supports separate desktop and mobile row estimates, resets to the start when filters change, exposes list position metadata to assistive technology, and remains keyboard-scrollable. A deterministic fixture supplies 2,000 mixed-domain entities for regression and DOM-bound tests.

## Consequences

- Every matching entity remains reachable without mounting thousands of interactive controls.
- Fixed row heights keep range calculation predictable and inexpensive; row layouts must remain within their reserved desktop and mobile heights.
- Filtering, bulk actions and ordering continue to operate on the full collection rather than only mounted rows.
- Future variable-height content would require measurement-based virtualisation or a different presentation.
