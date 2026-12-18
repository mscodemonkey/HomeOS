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
- When a launcher long press enters edit mode, retain pointer capture and immediately lift that launcher; the original press continues as the drag rather than requiring a second pickup.
- Confirm pickup at the threshold, independently of pointer movement, by enlarging the launcher and emitting one restrained, theme-contrasting neutral ring from the icon container. Use white in dark mode and black in light mode so system interaction feedback remains distinct from app state. Reduced-motion mode uses a static treatment.
- Apply the same confirmation to every later pickup while edit mode is active: pointer-down lifts and pulses the launcher immediately, while the movement threshold continues to prevent accidental layout changes.
- Model pickup feedback as a short-lived state separate from dragging. Remove it after the one-shot animation so responsive drop-preview reflow cannot restart the pulse while the pointer remains down.
- Render a single outlined placeholder at the currently resolved destination.
- Preview collision displacement before drop. For a one-cell launcher dropped on another launcher, locate the nearest reachable empty cell around the destination and shift only that local row-major chain into it. The dragged launcher's old position does not pull unrelated launchers across the page. Equal-distance vacancies prefer the side toward the source, matching the insertion direction the gesture implies. Incompatible widget collisions are rejected rather than silently choosing another cell.
- Treat the Dock as a first-class drop destination with an insertion placeholder and a six-item capacity.
- Commit one history entry on drop; pointer movement never writes persistent configuration.
- Float edit controls at the safe-area-aware viewport top-right so entering edit mode never changes grid geometry.
- Retain directional controls for keyboard and assistive-technology users.

## Consequences

The visible destination and committed destination use the same measured geometry. Grid-to-grid, grid-to-dock and dock-to-grid moves share one gesture. Responsive projection remains presentation-only and stored positions remain in the canonical twelve-column model.
