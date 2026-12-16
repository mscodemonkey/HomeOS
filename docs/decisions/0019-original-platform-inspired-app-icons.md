# ADR 0019: Original platform-inspired app icons

- Status: Accepted
- Date: 2026-12-16

## Context

HomeOS is a launcher-first interface and its app icons need to read as one coherent family. Familiar platform icon principles improve recognition, but HomeOS must not copy proprietary artwork or ship Apple assets.

## Decision

Create original HomeOS app icons using a consistent rounded-square construction inspired by contemporary platform icon guidance:

- use the shared HomeOS icon radius and responsive icon sizes;
- optically centre one clear Home Assistant or HomeOS glyph;
- favour a strong silhouette, restrained gradients and subtle material depth;
- avoid embedded text, excessive detail and state that depends on colour alone;
- verify legibility in light, dark, small, large and dock presentations;
- retain live badges as a separate launcher layer rather than baking them into artwork.

The Lights launcher is the first application of the system: an original warm-yellow HomeOS tile using Home Assistant's `mdi:lightbulb` glyph. It is visually inspired by the clarity and warmth of familiar tips/lighting icons without reproducing Apple artwork.

## Consequences

- Future app icons should extend this family instead of selecting unrelated symbols and gradients ad hoc.
- Home Assistant glyphs may be reused where they accurately describe the app, while HomeOS owns the surrounding material, colour and composition.
- Icon changes remain presentation-only and never alter Home Assistant registry data.
