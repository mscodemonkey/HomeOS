# ADR 0023: Spatial launcher drag model

Date: 2026-12-17

## Status

Accepted

## Context

The first launcher drag implementation inferred a destination by dividing the grid's outer bounding rectangle into equal columns at pointer-up. Phone tracks are fixed-width and centred with explicit gaps, so that approximation did not match visible cells. It also gave no lifted-object feedback, no destination preview, no live collision response and treated the favourites dock as a separate non-draggable editor action.

Apple's Home Screen behaviour and drag-and-drop guidance establish the expected model: the dragged item stays visibly attached to the pointer, one acceptable destination is continuously highlighted, occupied items move out of the way, the Dock accepts ordinary drag moves, and invalid destinations provide no affirmative cue. Accessible non-drag alternatives remain required.

## Decision

- Resolve pointer positions from the browser's measured grid tracks, padding and gaps rather than from the outer rectangle alone.
- Show a lifted, translucent launcher that follows the pointer throughout the gesture.
- Render a single outlined placeholder at the currently resolved destination.
- Preview collision displacement before drop. One-cell launchers use row-major insertion: intervening icons shift horizontally toward the vacated position and wrap only at row edges. Incompatible widget collisions are rejected rather than silently choosing another cell.
- Treat the Dock as a first-class drop destination with an insertion placeholder and a six-item capacity.
- Commit one history entry on drop; pointer movement never writes persistent configuration.
- Retain directional controls for keyboard and assistive-technology users.

## Consequences

The visible destination and committed destination use the same measured geometry. Grid-to-grid, grid-to-dock and dock-to-grid moves share one gesture. Responsive projection remains presentation-only and stored positions remain in the canonical four-column model.
