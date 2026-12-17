# ADR 0024: Canonical layout precision

Date: 2026-12-17

## Status

Accepted

## Context

HomeOS stored four logical columns but can render three to twelve responsive columns. On a five-column screen, two distinct visible cells could map back to the same stored coordinate. A drop into an empty visible cell could therefore be interpreted as a collision with the launcher in the following cell.

## Decision

- Persist the canonical column count with each home-screen configuration.
- Use twelve canonical columns, matching the largest supported responsive grid.
- Treat configurations without a column count as legacy four-column layouts and scale their horizontal positions once when loaded. The next explicit user save persists the upgraded coordinates; loading alone does not write configuration.
- Continue projecting canonical coordinates to the active responsive column count for presentation.
- When a visible destination is occupied, resolve its stable item ID through the projected layout and use that item's exact canonical coordinate for displacement; only empty destinations use proportional inverse mapping.
- Treat an occupied launcher destination as an insertion point, shifting intervening one-cell launchers through row-major cells toward the source. Do not swap distant cells or search arbitrary vertical positions; reject paths blocked by widgets.

## Consequences

Five- and six-column layouts have enough canonical precision to distinguish every visible one-cell destination. Existing layouts retain their relative horizontal arrangement, and the backend continues to validate bounded integer coordinates without modifying the Home Assistant registry.
