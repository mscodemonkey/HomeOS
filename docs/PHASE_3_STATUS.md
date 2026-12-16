# Phase 3 — Home Screen and Widgets status

Last updated: 2026-12-16 (Australia/Brisbane)

**Gate: OWNER-APPROVED TRANSITION — Phase 4 authorised on 2026-12-16.**

## Exit criterion

Complete home-screen customisation—including pages, apps, folders, dock, widgets, wallpaper, badges and Control Centre—survives browser reload and Home Assistant restart. Editing must support save, cancel, undo, restore defaults, collision prevention, responsive layouts and accessible non-drag alternatives.

## Dependencies

- Phase 2 profile configuration, revision-safe storage and administrator enforcement.
- App registry and responsive design tokens from Phase 1.
- Stable entity references and capability resolution for widget configuration.
- A deterministic layout/collision engine shared by pointer and accessible controls.

## Task list

- [x] Define schema 3 types for appearance, pages, app/folder/widget items, dock and Control Centre.
- [x] Add explicit schema 2-to-3 migration without losing discovery configuration.
- [x] Add backend validation for layout bounds, stable IDs and dock references.
- [x] Add pure responsive grid and collision-placement engine with 4/6/desktop column policies.
- [x] Replace the static launcher grid with persisted pages and dock defaults.
- [x] Add page create, rename, reorder and non-destructive delete, plus launcher moves between pages.
- [x] Add edit mode with save, cancel, undo and restore defaults.
- [x] Add pointer drag/drop plus keyboard/button alternatives.
- [x] Add folder create, rename, member reorder and delete lifecycle.
- [x] Add widget registry, gallery, independent instances, configuration and resizing.
- [x] Add initial light, climate, sensor, battery, scene, clock and generic widgets.
- [x] Add wallpaper, icon size, optional labels and global/per-app badges.
- [x] Add persisted, accessible Control Centre editing and navigation.
- [x] Validate mock loading/empty/error/unavailable states and resource cleanup.
- [x] Validate responsive mobile/tablet/desktop layouts without collisions.
- [ ] Validate complete customisation through browser reload and Home Assistant restart.

## Increment 1 — versioned layout foundation

- Owner authorised Phase 3 on 2026-12-06.
- HomeOS 0.3.0 introduces schema 3. Each profile now owns appearance preferences, a non-empty page collection, layout items, dock references and Control Centre items.
- App, folder and widget items use stable IDs and bounded integer grid positions. Dock entries must reference existing home-screen items.
- The explicit schema 2-to-3 migration preserves profile discovery state, exclusions, groups, app policies, entity references and the current storage revision while adding safe defaults.
- This increment is persistence infrastructure only. It does not represent the home-screen editor, widgets or Control Centre as complete.
- Local validation passed with 17 backend and 42 frontend tests, ESLint, strict TypeScript, mock/integration builds and package validation.
- Deployed HomeOS 0.3.0 to the household test instance, passed `ha core check`, loaded the existing 1,417-entity Phase 2 profile through schema 3, and saved the migrated configuration as revision 7.
- Restarted Home Assistant Core and confirmed the authenticated panel and migrated profile loaded normally with the existing Ask new-device policy, Lights discovery preview and complete entity registry intact.
- Hosted Home Assistant validation passed on the initial Phase 3 push. General CI exposed Python line-length formatting missed by the earlier local command sequence; the files were reformatted with Ruff and the full Python lint/test gate was rerun successfully before the corrective push.

## Increment 2 — responsive layout engine

- Added a pure home-screen layout engine with the specified four-column mobile and six-column tablet breakpoints, plus eight-column desktop and twelve-column expanded projections.
- Layout projection preserves stable item ordering, clamps item dimensions to the target grid and places collisions in the deterministic nearest free slot.
- Shared movement and resize operations enforce grid bounds and collision rules. Directional movement is suitable for keyboard/button alternatives and deliberately uses the same placement path intended for pointer editing.
- Added focused tests for breakpoints, rectangle edges, deterministic placement, desktop-to-mobile projection, collision-safe directional movement and resize rejection/acceptance.
- Frontend validation passes with 11 test files and 48 tests, plus ESLint, strict TypeScript and the mock production build.

## Increment 3 — persisted home-screen surface

- HomeOS 0.3.1 replaces the static launcher grid with the schema-backed active page and dock. Existing empty schema 3 profiles receive a capability-compatible recommended layout without hard-coded entity IDs.
- Added an initial accessible edit surface with save, cancel, undo, restore defaults and directional move buttons backed by the shared collision engine. The broader edit-mode criterion remains open until pointer drag/drop and the remaining item lifecycles are complete.
- Added loading, error and administrator read-only handling around configuration access. Layout writes continue to use revision-safe profile persistence.
- Local validation passed with 17 backend and 49 frontend tests, Ruff, ESLint, strict TypeScript, mock and integration builds, package validation and `git diff --check`.
- Deployed 0.3.1 to the household test instance and passed `ha core check`. In the authenticated HTTPS panel, the recommended page and four-item dock rendered correctly; directional move and undo worked; the layout saved as revision 8.
- Confirmed the saved layout reported `Layout loaded.` after a browser reload and again after a Home Assistant Core restart. Home Assistant was still restoring integrations during the restart check, so the live entity/app set correctly reflected temporarily unavailable domains rather than a stale snapshot.

## Increment 4 — collision-safe pointer editing

- HomeOS 0.3.4 adds pointer drag/drop for non-dock launchers. Pointer coordinates map from the responsive rendered grid back to the four-column canonical layout and then use the same nearest-slot collision engine as the accessible directional buttons.
- Added an eight-pixel drag threshold, pointer capture, edit-mode touch handling, visible drag state and screen-reader guidance for the directional alternative. ADR 0011 records why responsive projection remains presentation-only.
- Added pure tests for pointer placement, responsive-to-canonical mapping and CSS/measured row geometry fallback, plus a shell-level pointer gesture test. Local validation passes with 17 backend and 53 frontend tests, Ruff, ESLint, strict TypeScript, mock/integration builds, package validation and `git diff --check`.
- Real-instance validation exposed that `grid-auto-rows` can resolve to a non-numeric CSS value in the Home Assistant panel. The original fallback treated pixels as rows and produced a valid but incorrect large row index. The implementation now reads an explicit row-height token and falls back to measured launcher height; the saved regression probe placed Sensors at canonical `{x: 3, y: 2}` rather than row 28.
- The corrected pointer layout saved as revision 12 after the earlier revision 9 persistence probe survived browser reload and a Home Assistant Core restart. The household profile was then restored to the complete recommended layout and saved as revision 13.

## Increment 5 — non-destructive page management

- HomeOS 0.3.5 adds page creation, renaming, reordering and deletion, plus an accessible per-launcher page selector. Stable page and item IDs are preserved through every operation.
- Deleting a page collision-safely merges all of its items into the first remaining page; the final page cannot be deleted. Dock items cannot be moved through the page selector and dock references survive page deletion. ADR 0012 records the non-destructive lifecycle.
- Pure page-management tests cover add/rename/reorder, collision-safe cross-page moves, dock protection and delete merging. The shell test exercises create, rename and a real launcher move. Local validation passes with 17 backend and 57 frontend tests, Ruff, ESLint, strict TypeScript, mock/integration builds, package validation and `git diff --check`.
- On the household test instance, a Test page was created, renamed to Validation and received the Sensors launcher. The layout saved as revision 14; the page and launcher survived browser reload and Home Assistant Core restart.
- Deleting Validation returned Sensors to Home without removing the launcher or changing the dock. The clean single-page household layout saved as revision 15.

## Increment 6 — non-destructive app folders

- HomeOS 0.3.6 adds folder creation, opening, renaming, member addition/removal/reordering, grid movement and deletion. Folder contents expose their apps through accessible buttons.
- App launchers retain their stable items while folder membership hides them from page projection. Removing a member or deleting a folder reveals the original launcher with its ID, position and configuration intact. ADR 0013 records this model.
- Server validation now requires every folder member to reference an app item on the same page, permits only one folder membership per app on that page and rejects dock apps as folder members.
- Local validation passes with 19 backend and 61 frontend tests, Ruff, ESLint, strict TypeScript, mock/integration builds, package validation and `git diff --check`.
- On the household instance, Monitoring was created with Security and Cameras, renamed to Status, reordered, had Security removed and Sensors added, and saved as revision 16. The folder, member order and launcher visibility survived browser reload and Home Assistant Core restart.
- Deleting Status immediately restored the original Cameras and Sensors launchers. The clean layout saved as revision 17; direct storage inspection confirmed zero folders, all eleven original stable app item IDs and the unchanged four-item dock.

## Increment 7 — trusted widget registry foundation

- HomeOS 0.3.7 adds a typed, local-only widget registry and gallery, stable independent widget instances, validated configuration, supported-size selection, collision-safe placement/resizing and removal. ADR 0014 records the trusted-registry boundary; unknown persisted widget types remain visible and removable but are never executed.
- The Clock reference widget provides 12/24-hour and seconds options across 2 × 1, 2 × 2 and 4 × 1 sizes. Its timer adapts to the selected precision and is cleaned up on unmount; a per-widget error boundary isolates render failures.
- Server validation enforces the Clock configuration keys, boolean value types and supported sizes. Pure management tests cover independent instances, configuration, resizing, collisions and selective removal; the shell lifecycle test covers add, configure, resize and remove.
- Local validation passes with 20 backend and 65 frontend tests, Ruff, ESLint, strict TypeScript, mock/integration builds, package validation and `git diff --check`.
- On the household instance, two Clock instances were added and one was configured for seconds and resized to 2 × 2. Revision 18 survived browser reload and Home Assistant Core restart with both independent instances and their distinct settings intact.
- Removing the first Clock saved revision 19 and left the configured Clock intact after reload. Removing the second saved revision 20 and restored the original widget-free household layout.

## Increment 8 — entity-bound read-only widgets

- HomeOS 0.3.8 adds shared entity binding through the authenticated adapter plus Generic Entity, Sensor and Battery widgets. ADR 0015 records the connection, filtering and recovery model; widgets open no independent connection and infer no units.
- Widget definitions filter the editor to compatible live entities. Sensor accepts sensor and binary-sensor domains, Battery requires Home Assistant's battery device class, and Generic Entity accepts any current entity. Each supports an optional presentation-only custom name and 2 × 1 or 2 × 2 layouts.
- Entity widgets render live state and Home Assistant-provided units, retain an editable empty selection, and explicitly distinguish missing, unknown and unavailable entities. They remain read-only in this increment; capability-aware controls are reserved for the Light, Climate and Scene widget work.
- Server validation enforces exact entity-widget configuration keys, bounded names, plausible entity IDs and supported sizes. Local validation passes with 21 backend and 66 frontend tests, Ruff, ESLint, strict TypeScript, mock/integration builds, package validation and `git diff --check`.
- On the household instance, a Battery widget displayed Martin iPhone Battery Level at 100%, while a Sensor widget displayed Corridor Motion Sensor Temperature at 26.12 °C, accepted the custom name Hallway temperature and resized to 2 × 2. Revision 21 survived browser reload and Home Assistant Core restart; during integration restoration the sensor correctly rendered Unknown instead of a stale value.
- Both validation widgets were removed and the original widget-free household layout saved as revision 22. The initial widget-set task remains open because Light, Climate and Scene widgets are not yet implemented.

## Increment 9 — production panel style delivery fix

- HomeOS 0.3.9 fixes a production-only style delivery defect identified from the owner's screenshot: Vite extracted the home-screen stylesheet, but the Home Assistant custom panel registered only the JavaScript module. Home-screen layout and widget markup therefore rendered without its grid, surfaces, borders or spacing.
- Home-screen and entity-manager styles now follow the established panel-safe inline injection path used by the shell and diagnostic view. The integration bundle contains all panel CSS and produces no orphaned stylesheet dependency.
- A regression test requires both inline style hosts. Local validation passes with 21 backend and 67 frontend tests, lint, strict TypeScript, mock/integration builds, package validation and a production-bundle CSS check.
- Deployed 0.3.9, passed `ha core check`, restarted Core and visually confirmed the owner's existing 2 × 2 Clock widget renders inside a bordered translucent tile with centred, separated time and date. The owner's revision 23 widget configuration was preserved unchanged.

## Increment 10 — launcher interaction and remaining Phase 3 surfaces

- HomeOS 0.4.1 completes the local implementation of interactive Light, Climate and Scene widgets; launcher/dock membership editing; wallpaper, icon, label and badge preferences; and a persisted Control Centre. Confirmed service actions use the shared authenticated adapter, expose pending/error state and rebase configuration saves on the latest revision.
- The home surface now follows a launcher-first navigation model. App and folder launchers are icon-and-label controls directly on the wallpaper, badges attach to icons, Settings and Devices are normal launchers, and the dock is reserved for favourites. Horizontal swipe, page dots, long press and the accessible Edit/directional alternatives cover page navigation and rearrangement.
- ADRs 0016 and 0017 record action confirmation/revision rebasing and launcher-first navigation. Local frontend validation passes with 77 tests, ESLint, strict TypeScript and a production build.
- Deployed 0.4.1 to Home Assistant 2026.12.2 after `ha core check`. A version bump from 0.4.0 was required because an outdated bundle had briefly populated the browser module cache under the 0.4.0 URL. The authenticated HTTPS panel then showed card-free icons and icon badges, Settings and Devices as normal apps, Lights/Climate/Switches as dock favourites, and the preserved 2 × 2 Clock widget.
- The normalised layout saved at revision 26 and survived browser reload with Devices persisted and Settings absent from the dock. Settings and Devices launch correctly, long press enters edit mode, Control Centre opens, and the 390 × 844 launcher remains usable.
- A temporary Light widget bound to `light.hue_go_martin` saved at revision 27. It reported the original Off state, turned the light On with live widget and badge feedback, and restored Off. The binding survived a Core restart, rendered explicit Unavailable while integrations restored, and recovered to an enabled Off control. Removing the probe restored the owner's launcher and Clock layout at revision 28.
- Live multi-page swipe/page-dot persistence, appearance persistence and a populated Control Centre across restart remain to be exercised together before the Phase 3 exit criterion is marked passed.

## Phase boundary

- On 2026-12-16 the owner explicitly directed development to move to the next stage after reviewing the deployed launcher and live Light widget validation.
- Phase 4 is therefore authorised under the product specification's owner-approved revised approach. The outstanding combined multi-page, appearance and populated-Control-Centre restart exercise remains recorded above and is not represented as completed.
