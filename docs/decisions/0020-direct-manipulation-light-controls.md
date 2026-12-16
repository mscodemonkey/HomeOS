# ADR 0020: Direct-manipulation light controls

- Status: Accepted
- Date: 2026-12-16

## Context

Separate Apply buttons make a light detail sheet feel like a configuration form. Brightness, temperature, colour and effect are direct device controls, but sending every intermediate slider value would produce unnecessary Home Assistant traffic and poor feedback on slower integrations.

## Decision

- Commit range controls when pointer interaction ends or a keyboard adjustment completes, not on every intermediate value.
- Commit discrete colour presets, custom colour selection and effects when selected.
- Give every capability row a recognisable glyph container and reuse the confirmed-state echo/error language from light pills.
- Keep one pending target per capability and disable only that control until Home Assistant's subscribed attributes confirm the requested value, the service rejects it, or a 10-second timeout expires.
- Provide original colour presets and a custom colour-wheel affordance; do not copy proprietary platform artwork.

## Consequences

- Common control requires one interaction instead of a change followed by Apply.
- Slider previews remain local until the user finishes interacting, reducing service traffic.
- Attribute confirmation is capability-specific and tolerates the real numeric conversion used for brightness and colour temperature.
- Failures stay visually compact while remaining available to assistive technology.
