# ADR 0010: Keep panel styles and tokens on the HomeOS route root

- Status: Accepted
- Date: 2026-12-05

## Context

Home Assistant mounts custom panels inside its frontend tree. HomeOS inlines its stylesheet with the rendered application, but the original shell removed that style element when navigating to the early-return Manage and Diagnostics routes. Design tokens were also declared only on `:root`, which is outside the effective panel styling boundary in the live Home Assistant frontend.

The result was functional but mostly native-looking management and diagnostics screens, transparent surfaces, and unreliable live theme inheritance.

## Decision

Every HomeOS route keeps the inline stylesheet mounted. Routes outside the main shell receive a dedicated `homeos-route-root` wrapper. Default, theme and glass-quality custom properties are declared on HomeOS-owned shell and route roots in addition to standalone `:root` support.

Theme and glass preferences are also represented as data attributes on the rendered HomeOS root. Document-level attributes remain for standalone mock compatibility, but live panel styling no longer depends on crossing a Home Assistant tree boundary.

## Consequences

- Home, Settings, Manage and Diagnostics use the same self-contained visual system in Home Assistant and standalone mock mode.
- Theme changes remain local to HomeOS and cannot accidentally restyle the surrounding Home Assistant frontend.
- Route tests require the inline style element to remain present on Manage and Diagnostics.
