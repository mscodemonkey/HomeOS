# HomeOS design system

Phase 1 implements an original, iOS-inspired visual language without proprietary Apple assets.

## Foundations

- Spacing uses a 4px base: 4, 8, 12, 16, 24, and 32px tokens.
- Cards and widgets use a 24px radius; app icons use a 22% radius.
- Interactive targets are at least 44px high.
- Standard transitions use 220ms; `prefers-reduced-motion` removes non-essential motion.
- System typography uses platform fonts with readable fallbacks.
- Focus uses a high-contrast 3px outline and never relies on colour alone.

## Appearance

Theme modes are System, Light, and Dark. Glass quality modes are Full (20px blur), Reduced (8px blur with stronger surfaces), and Opaque Performance (no blur). Settings change temporary presentation state only in Phase 1; authoritative profile persistence belongs to Phase 2 and later.

## Layout

Desktop and tablet use a persistent navigation rail. Below 600px, navigation becomes a reachable bottom bar and app tiles use a compact two-column visual grid. Content widths and type scale fluidly without overlapping.

## Shared surfaces

`GlassSurface` provides the central translucent surface treatment. `ErrorBoundary` isolates shell failures and explicitly states that Home Assistant devices and dashboards are unaffected. App definitions come from one registry rather than duplicated navigation markup.
