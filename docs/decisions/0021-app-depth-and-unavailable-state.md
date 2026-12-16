# ADR 0021: App depth and unavailable light state

## Status

Accepted — 2026-12-16.

## Decision

Open app routes soften the selected HomeOS wallpaper with a restrained 9px blur, 92% saturation and 10% veil. Reduced-glass mode uses a 4px blur; opaque mode uses a solid surface. Launcher pages remain sharp so the transition communicates navigation depth without losing recognisable wallpaper detail.

Off light pills remain translucent glass. Their circular icon containers use a subtle inner hairline so the boundary remains visible on dark wallpapers. Unavailable lights replace the normal filled glyph with Home Assistant's outlined lightbulb glyph in a muted neutral colour; no separate exclamation badge is shown.

## Rationale

The state, glyph and accessible disabled semantics already communicate unavailability. A second warning badge added visual noise and competed with command-error feedback. The icon-container hairline improves dark-mode legibility while retaining the deliberately quiet idle state.

## Consequences

- Command failures remain the only temporary red error treatment.
- The wallpaper treatment must respect glass-quality preferences and must not obscure app content.
- Availability remains explicit in visible state text and accessibility attributes rather than relying on colour alone.
