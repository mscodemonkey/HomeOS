# ADR 0011: Resolve pointer editing through the canonical layout

Date: 2026-12-06

## Status

Accepted

## Context

HomeOS renders a persisted four-column canonical home-screen layout into four, six, eight or twelve responsive columns. Pointer dragging must not create separate device-specific positions, bypass collision handling or behave differently from the accessible directional controls.

## Decision

Pointer coordinates are mapped from the rendered grid back into the four-column canonical grid. The requested canonical position is then resolved by the same nearest-slot collision engine used by directional movement. Only the canonical result is added to the edit history and persisted.

Dragging starts after an eight-pixel movement threshold. Pointer capture keeps the gesture attached to its launcher, and `touch-action: none` is limited to non-dock launchers while edit mode is active. Directional buttons remain available and are explicitly described as the non-drag alternative.

## Consequences

- A profile retains one portable layout rather than a layout per breakpoint.
- Pointer and accessible controls share bounds and collision guarantees.
- Responsive projection remains presentation-only and is reproducible after reload.
- Moving items between pages and configuring the dock remain separate Phase 3 increments.
