# Changelog

All notable changes will be documented here.

## [Unreleased]

### Added

- The neutral pickup ring is reduced from 4 px to 2 px and begins at 0.98× before reaching 1.09×, making its compact outward movement readable instead of appearing as a stationary fade.
- Pickup feedback now uses a neutral high-contrast system ring—white in dark mode and black in light mode, including automatic OS theme resolution—instead of potentially low-contrast app accent colours.
- The one-shot pickup pulse now uses a broad 4 px band with compact 1.09× travel and no glow, avoiding both a thin error-outline appearance and excessive spread.
- Pickup pulse state is now a 700 ms one-shot independent of the persistent drag state, preventing responsive collision previews from restarting it; the ring is reduced to 1.5 px, 58% peak opacity and 1.18× travel without glow.
- Every launcher pickup while already editing now scales and pulses immediately on pointer-down, before movement; the pickup ring renders from the icon-container boundary above its background for dependable wallpaper contrast.
- A long-pressed launcher now grows at the pickup threshold before it moves and emits one restrained outward ring using its app-icon accent colour; reduced-motion mode substitutes a static accent outline.
- Home-screen edit controls now float at the viewport's safe-area-aware top-right without shifting the launcher grid, and a launcher long press enters edit mode with that launcher already lifted for the same continuous drag gesture.
- Occupied launcher drops now displace only the shortest destination-local chain into the nearest free cell, so inserting Cameras beside Settings moves Settings right without collapsing unrelated launchers toward Cameras' old position.
- Touch launchers now suppress native text selection, image dragging, copy callouts and browser tap-highlight flashes while retaining normal tapping, accessible keyboard focus and edit-mode pointer dragging.
- Responsive launcher drops now preserve genuinely empty visible cells by upgrading legacy four-column layouts to a twelve-column canonical grid; the drop outline matches the square launcher cell.
- Occupied responsive cells now resolve to the visible occupant's exact stored coordinate, so dropping on Access displaces Access while dropping in the adjacent empty cell leaves it untouched.
- Launcher collisions now use iOS-style row-major insertion: intervening icons shift horizontally one cell toward the vacated position and wrap only across row edges instead of swapping or jumping vertically.
- Spatial launcher dragging now uses measured grid tracks, a lifted pointer-following preview, a visible snap outline, live same-size collision displacement, and first-class Dock insertion/removal instead of guessing a destination after release.
- Home-screen editing now opens as a focused launcher rearrangement mode: icons jiggle, drag-and-drop snaps to the grid, and a top checkmark saves and exits. Structural, widget and appearance tools remain available behind a separate `＋` control instead of expanding across the home screen.
- Climate detail controls now expose capability-driven fan speed: Auto is a separate switch and HA-advertised manual speeds form a discrete, endpoint-aligned slider with confirmation feedback.
- Climate now follows the Lights interaction model: tap toggles power with confirmed-state feedback, while long press or Shift+Enter opens an HA-capability-aware temperature arc and immediate mode selector.
- Climate details retain a dedicated confirmed Power switch for completeness; Off is not duplicated among the conventional HVAC mode buttons.
- Typed build-time HomeOS app discovery, manifest-owned glyph and colour schemes, lazy app hosting, render-failure isolation and a bundled-app SDK; Lights no longer requires shell-specific routing or icon CSS.
- Phase 4 core-app foundation started with an owner-approved transition from Phase 3; outstanding combined Phase 3 live validation remains documented rather than marked complete.
- Capability-aware Lights detail sheet with entity-bounded brightness, colour temperature, RGB and effect controls, plus an explicit on/off-only state.
- Home Assistant-native light icons and stateful pill controls: tap toggles, long press opens advanced controls, and capability metadata stays out of the everyday view.
- Responsive HomeOS Alpine wallpaper family with independently composed light/dark landscape and portrait assets.
- Confirmed-state light feedback: restrained echo rings radiate from the icon container until Home Assistant reports the requested state; failures produce one red pulse and a temporary red glyph without visible diagnostic text.
- Original yellow Lights launcher icon using Home Assistant's lightbulb glyph and documented platform-inspired HomeOS icon construction rules.
- Direct-manipulation light details: sliders apply on release/keyboard completion, colours and effects apply on selection, glyph containers show confirmed-state feedback, and the colour control provides warm presets plus a custom colour wheel.
- Layered liquid-glass treatment for the Lights control overlay and its capability surfaces.
- Softer liquid-glass perimeter highlights so the control sheet reads as refractive material instead of an outlined card.
- Glass off-state light pills, subtle icon-container hairlines, and a neutral outlined glyph for unavailable lights without a separate warning badge.
- App-route depth treatment that softly blurs and desaturates the wallpaper behind open apps, with reduced and opaque glass fallbacks.
- A confirmed-state power switch inside light detail controls, including lights opened while off.
- A distinct pulsing Starting up state while Home Assistant is restoring the household light snapshot.
- Climate SDK proof with area grouping, live current/target temperatures, HA units, startup/availability states, and confirmed min/max/step-aware target controls.
- Shared app entity-collection and confirmed-action hooks used by Climate.
- Lights moved from the recommended favourites dock to a normal labelled home-screen launcher, including a narrow migration for the untouched legacy recommended dock.
- Home-grid projection now excludes dock members before placement, eliminating invisible reserved cells at the beginning of launcher rows.

- Phase 3 schema 3 foundation for profile-owned appearance, pages, app/folder/widget layout items, dock references and Control Centre configuration.
- Explicit Phase 2-to-3 migration and backend validation for stable layout IDs and bounded positions.
- Pure responsive grid projection, collision placement, directional movement and resize constraints for the Phase 3 editor.
- Schema-backed home-screen page and dock rendering with recommended defaults, revision-safe saving, and initial accessible save/cancel/undo/restore/directional edit controls.
- Pointer drag/drop mapped from responsive grids into the shared canonical collision-safe layout engine.
- Non-destructive home-screen page creation, renaming, ordering and deletion, plus collision-safe launcher moves between pages.
- Non-destructive app folders with stable launcher membership, member ordering, accessible editing and server-validated invariants.
- Trusted typed widget registry and gallery with independent instances, error isolation, validated configuration, collision-safe resizing and a functional clock widget.
- Shared entity-bound widget presentation with capability-filtered Generic Entity, Sensor and Battery widgets, live state/unit display, custom names and explicit missing/unavailable states.
- Phase 3 launcher surfaces: interactive Light, Climate and Scene widgets; app launcher and favourites-dock editing; persisted wallpapers, icon sizes, labels and global/per-app badges; and a persistent accessible Control Centre for entity, scene, script, group and app controls.
- Launcher-first navigation with card-free app icons, icon badges, swipeable pages, long-press rearrangement, page dots and normal Settings and Devices app launchers.

### Fixed

- Phone launcher labels now share the artwork's measured host-offset compensation, keeping each label centred beneath its visible icon.
- Phone launcher gutters are now fixed at 16px; the responsive engine adds or removes columns based on available width and the selected icon size instead of stretching spacing.
- Phone launcher artwork now compensates for the HA host's measured 6px inner offset, completing exact widget-to-icon edge alignment.
- Phone launcher artwork and folders now anchor to their grid-track edges, removing the final inner centring offset from otherwise aligned widgets.
- Phone widgets and launchers now share the same icon-width grid tracks, so widget edges align with launcher edges and declared widget spans retain their aspect ratios.
- Mobile HomeOS launchers now use iOS-like visual proportions: larger 64/78/90px icon choices, proportionally scaled glyphs and badges, and a tighter four-column rhythm without shrinking widgets.
- The Climate launcher now uses the same air-conditioner glyph as HVAC device cards.
- Climate cards now prefer HA-assigned icons, use an air-conditioner fallback for HVAC entities, and explicitly centre their glyph box instead of relying on the optically bottom-heavy thermostat path.
- The Climate fan control now uses a compact two-row hierarchy and reports `Automatic` instead of a contradictory manual speed while Auto is enabled.
- Device identity eyebrows now have slightly more separation from their friendly-name headings.
- Climate and Lights detail sheets now show a shared eyebrow identity above the friendly name, preferring Home Assistant manufacturer/model metadata and falling back to the entity integration name; their power switches now share the same compact geometry.
- Shared app entity collections now re-resolve presentation metadata when live HA state arrives after startup, preventing entity IDs from remaining in place of late friendly names.
- Climate drag gestures now stop at the missing arc segment for the remainder of the gesture, preventing endpoint traversal, and the mode group no longer uses a visually notched form legend.
- The Climate temperature scale now transitions from cool blue/cyan to a warm orange maximum instead of green/purple, matching the meaning of the range.
- Climate now draws the arc and handle from one geometry source, keeping the knob on the stroke centreline, and clamps pointer movement in the lower gap to the nearest endpoint instead of wrapping minimum to maximum.
- The Climate arc is now directly draggable and keyboard-operable, current temperature sits inside the dial hierarchy, and HVAC modes use conventional icon buttons while power remains the separate card toggle.
- Shared app frames and liquid-glass detail sheets now own their SDK styling, so Climate and future apps render controls as fixed overlays; active Climate cards now use the same high-contrast on-state language as Lights.
- Reconcile a fresh Home Assistant state snapshot before treating a successful light service call as an unconfirmed failure.
- Inset the custom effect-select chevron and reduce app-route wallpaper blur so app depth retains more wallpaper detail.
- Keep house-wide startup recovery in Connecting until the live snapshot actually settles, avoiding a transient all-device No response state.
- Prevent capability-control feedback rings from being clipped at the left edge of the control row.
- Inline the home-screen stylesheet in the Home Assistant custom panel so launcher grids, glass widget surfaces, spacing and edit controls render in production instead of relying on an unreferenced extracted CSS asset.
- Phase 0 repository scaffold.
- Minimal custom panel, authenticated connection adapter, registry diagnostics, guarded light control, versioned configuration storage, and mock mode.
- Architecture decisions, validation checklist, development guide, and CI checks.
- Real-instance validation on Home Assistant 2026.11.1 and a production-bundle fix for browser environments without Node's `process` global.
- Direct authenticated WebSocket service targeting and confirmed real-light control using `light.hue_go_martin`.
- Isolated Home Assistant 2025.12.4 panel, authentication, registry, and restart-persistence validation.
- Hassfest schema/dependency declarations and HACS-compatible integration-local brand asset placement.
- HomeOS 0.1.1 admin enforcement for configuration writes, explicit non-admin read-only UI, and cache-busted panel loading.
- Live non-admin registry/permission validation and manual standalone mock-browser validation.
- Phase 0 closure after independently confirmed HomeOS off/on control of `light.hue_go_martin`.
- Phase 1 responsive shell foundation with central tokens, three theme modes, three glass modes, app registry, settings, error isolation, and expanded mock fixtures.
- Phase 2 schema migration, profile-aware entity overrides, virtual groups, and searchable entity-management foundation.
- Phase 2 automatic/manual/rules policy resolver, precedence tests, registry filters, rule previews and filtered bulk actions.
- Phase 2 central capability resolver and capability-aware entity and rule filtering.
- Phase 2 stable entity references, rename resolution and missing-entity preservation.
- Phase 2 missing-entity replacement, unavailable filtering and individual override reset.
- Phase 2 first-run discovery baseline and subsequent auto-include, ask, or keep-excluded new-device policies.
- Phase 2 bounded entity and group-membership list virtualisation with a 2,000-entity performance fixture.
- Phase 2 route-stable panel styling and expanded keyboard focus treatment for responsive accessibility.
- Phase 2 HTTP-compatible local ID generation for virtual groups and discovery rules.
- Phase 2 virtual-group rename/delete controls with orphaned-reference cleanup.
- Atomic entity reordering so both sides of a move persist together.
