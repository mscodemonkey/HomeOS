# ADR 0018: Light pill primary interaction

- Status: Accepted
- Date: 2026-12-16

## Context

The Lights app should resemble a calm Apple Home-style surface. Always-visible capability labels and a separate Details button make common controls noisy, while Home Assistant already supplies presentation icons and capability data.

## Decision

Render each light as one stateful pill. A normal pointer or keyboard activation toggles the light. A 550 ms long press opens capability-aware controls; `Shift+Enter` is the explicit keyboard alternative. The pill uses the entity-state icon first, the entity-registry icon second, and `mdi:lightbulb` only as a fallback.

Show the current on/off, brightness, unavailable and pending states in the pill. Do not render capability chips or a Details button in the normal view. Keep advanced controls implemented and available through the secondary interaction so a future per-mini-app setting can choose their visibility without changing the Home Assistant adapter.

## Consequences

- The primary surface is simpler and the whole target is usable for the common action.
- Native Home Assistant icon assignments remain authoritative and no registry presentation data is modified.
- Long press is not the sole accessible route because keyboard users have `Shift+Enter` and assistive technology receives an instructional accessible name.
- A future Lights setting may expose or hide advanced affordances without changing command or capability logic.
