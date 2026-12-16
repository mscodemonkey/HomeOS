# ADR 0017: Launcher-first home navigation

Date: 2026-12-16

## Status

Accepted

## Context

HomeOS is a home launcher rather than a dashboard of navigation cards. Persistent sidebar and mobile tab navigation duplicated destinations, reduced wallpaper space and made category launchers look like dashboard tiles. Settings and device visibility are applications in the same mental model as Lights or Climate. Widgets are distinct: they may use glass surfaces because their purpose is to present live information or controls.

## Decision

- App and folder launchers render as an icon and optional label directly on the wallpaper, with an invisible accessible touch target of at least 44 pixels.
- Badges attach to the app icon. Launcher cells do not receive glass/card backgrounds.
- Settings and Devices are mandatory normal launchers and are removed from the dock during layout normalisation.
- The dock is an optional shared glass surface containing user-selected favourites only.
- Pages expose horizontal swipe navigation and accessible page-dot buttons. Long press enters rearrangement mode; the explicit Edit button and directional controls remain the non-gesture alternatives.
- Widgets retain glass surfaces and remain independent layout items.
- Category launchers may be visible before their production applications are implemented. Phase 4 remains responsible for the Lights application and capability-aware light-detail controls.

## Consequences

Existing layouts keep their stable item IDs, widgets, folders and favourite dock entries. A missing Devices or Settings launcher is added in the in-memory draft and persisted on the next owner save. Settings is removed from legacy docks without deleting its launcher. Navigation chrome no longer competes with the launcher surface.
