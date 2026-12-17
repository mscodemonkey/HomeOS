# Phase 4 — Core Apps status

Last updated: 2026-12-16 (Australia/Brisbane)

**Gate: IN PROGRESS — do not start Phase 5.**

## Exit criterion

Lights, Climate, Switches, Sensors and Scenes provide real Home Assistant control, capability-aware UI, shared management, search, details, history and group controls. Loading, empty, error and unavailable states must work on mobile and desktop with accessible alternatives.

## Dependencies

- Phase 2 discovery, inclusion/exclusion, virtual groups and capability resolution.
- Phase 3 launcher navigation, widgets, badges and persisted configuration.
- The single authenticated Home Assistant adapter and revision-safe profile storage.

## Task list

- [x] Add a typed, build-time-discovered app framework and migrate Lights away from shell-specific routing.
- [x] Build shared app navigation, grouped entity collection and device-card primitives.
- [ ] Add global search respecting profile inclusion and a separate management path for excluded entities.
- [ ] Implement Lights with room/custom groups, counts, individual/group controls, brightness, colour temperature, RGB, effects, scenes, favourites and detail navigation.
- [ ] Implement Climate with real units, min/max/step, modes, fan/swing/presets, zones, availability, favourites and history.
- [ ] Implement Switches without treating switches as lights.
- [ ] Implement Sensors categories, current values/units, last update, availability, presentation thresholds and history.
- [ ] Implement Scenes activation, grouping, favourites and add-to-widget/Control-Centre paths.
- [ ] Add shared detail, history and partial-failure group-control handling.
- [ ] Validate mock and real Home Assistant controls, external state updates, failures and reconnect behavior.
- [ ] Validate accessibility and responsive mobile/desktop layouts.

## Increment 1 — shared core-app foundation

- Owner authorised Phase 4 on 2026-12-16. Implementation begins with shared primitives and the smallest functional Lights increment; production functionality for the remaining apps is not represented as complete.
- HomeOS 0.4.2 adds shared AppFrame, loading/empty/error states and a reusable app-entity resolver that applies existing automatic/manual/rules inclusion, explicit exclusions, stable overrides, capabilities and Home Assistant area/device metadata.
- The Lights launcher now opens a production app foundation grouped by HA area. It reports live total/per-room on counts, uses presentation overrides, exposes capability summaries, disables unavailable entities and sends confirmed on/off commands through the shared adapter. It does not yet claim brightness, colour, effects, details, search, favourites or group controls.
- Local validation passes with 78 frontend and 22 backend tests, ESLint, strict TypeScript, Ruff and a production build.
- Deployed 0.4.2 after `ha core check` to Home Assistant 2026.12.2. The authenticated Lights app resolved 31 included household lights into Back Stairs, Bedroom, Dining Area, Hall, Living Room, Office, Outside and Other using live registry metadata. During startup it exposed disabled Unavailable states; available entities subsequently recovered through the live subscription without a refresh. No household device was actuated during this validation increment.

## Increment 2 — capability-aware light details

- HomeOS 0.4.4 adds a reusable accessible bottom sheet and a Lights detail surface. Brightness, colour temperature, RGB colour and effect controls render only when the central capability resolver reports support; on/off-only lights explicitly show that limitation.
- Colour-temperature bounds use the entity's actual Kelvin minimum and maximum. Brightness is translated through Home Assistant's percentage service field, RGB is sent as an explicit triplet, and effects are restricted to the entity-provided effect list. All actions expose pending and success/error state through the shared adapter.
- The mock adapter now includes an advanced colour light and reconciles brightness, Kelvin, RGB and effect commands. Shell tests require advanced controls to appear for that fixture and remain absent for an on/off-only light.
- Live validation on Hue Go Martin confirmed brightness, colour temperature, RGB and its integration-provided effect list render in the detail sheet, while Office Big Light exposes only the explicit on/off-only message. The first inspection caught that the browser snapped Hue's 4,333 K value to the 50 K range step while the text retained the unsnapped number; initial values are now normalised to the entity-bounded input step so visual and accessible values agree. No live device command was issued during this inspection.

## Increment 3 — stateful light pills and responsive wallpaper

- HomeOS 0.4.5 replaces card-and-button light rows with a single stateful pill. A normal activation toggles the light; a 550 ms long press opens the existing capability-aware detail sheet. `Shift+Enter` provides the keyboard equivalent and the accessible label announces the interaction.
- Each pill prefers the live entity `icon`, then its entity-registry icon, and finally `mdi:lightbulb`. On/off, brightness and no-response states are visible without exposing capability chips or a separate Details button. Advanced controls remain available but deliberately secondary until per-mini-app settings are implemented.
- The default HomeOS Alpine wallpaper is supplied as four local assets: light and dark landscape compositions plus independently composed portrait fallbacks. Theme and viewport select the appropriate asset without cloud access.
- Local validation passed with 78 frontend and 22 backend tests, ESLint, strict TypeScript, Ruff, packaging validation and a production build. After `ha core check`, the 0.4.5 deployment on Home Assistant 2026.12.2 visibly loaded all four theme/viewport wallpaper combinations. The live Lights view recovered from startup No response states to 10 confirmed-on entities without refresh, displayed HA-provided icons and state text, and showed no capability chips or Details buttons. A 700 ms press opened Hue Go Martin's advanced controls without issuing a device command.

## Increment 4 — confirmed-state feedback and Lights launcher identity

- HomeOS 0.4.6 removes the visible `Command sent` diagnostic from light pills. Two restrained rings radiate from the unchanged icon container while waiting for the live Home Assistant subscription to report the requested on/off state. Confirmation stops the animation; rejection or a 10-second confirmation timeout produces one 900 ms red ring and temporarily changes the glyph to red.
- The effect remains clipped inside the pill, preserves the exact idle presentation and has a static reduced-motion equivalent. Pending controls are disabled against repeat activation; pending and failure states remain available through `aria-busy`, the control's accessible name and an assistive-technology-only alert.
- The Lights launcher now uses Home Assistant's `mdi:lightbulb` glyph on an original warm-yellow HomeOS tile. ADR 0019 defines shared platform-inspired construction rules without using proprietary Apple artwork.
- Local validation passes with 80 frontend and 22 backend tests, ESLint, strict TypeScript, Ruff, packaging validation and a production build. Live validation on Home Assistant 2026.12.2 confirmed the pending class and disabled state appear immediately, clear only after the subscribed state matches, and do not falsely claim success when a restore request is accepted but initially unconfirmed. Hue Go Martin was restored to its original on state at 35% and remained stable after a follow-up check.

## Increment 5 — direct-manipulation light details

- HomeOS 0.4.9 removes Apply buttons from advanced light controls. Brightness and colour-temperature sliders commit once on pointer release or keyboard adjustment; colour presets, the custom colour picker and effects commit on selection. Fresh release keys were used through visual refinement so browsers cannot retain the pre-fix custom colour ring or nested control surfaces.
- Each capability row has a distinct Home Assistant glyph container. It reuses the restrained outward echo while the corresponding live attribute is awaiting confirmation and the temporary red glyph/error pulse on service rejection or a 10-second timeout. Other capability controls remain independently usable.
- The original HomeOS colour palette presents four useful warm/accent presets and a rainbow-ring custom picker inspired by familiar direct colour-selection patterns without copying proprietary artwork.
- The detail overlay is the single liquid-glass layer, using a softened refractive scrim, saturated blur, translucent gradients and edge highlights. Capability controls float directly on that surface without redundant nested pills.
- HomeOS 0.4.10 reduces the sheet perimeter and inset-highlight contrast after live visual review, retaining depth through refraction and shadow rather than a pronounced white outline.
- Tests verify that slider movement alone does not issue a command, release does, colour/effect selection applies immediately, and no Apply button or visible `Command sent` diagnostic remains.

## Increment 6 — app depth and unavailable presentation

- HomeOS 0.4.11 gives open apps visual depth by softly blurring and desaturating the wallpaper beneath them. Reduced-glass mode lowers the blur and opaque mode replaces it with a solid surface.
- Off light pills now use the shared translucent glass language. A low-contrast inner hairline makes the circular icon container legible against dark wallpapers without turning it into a pronounced outline.
- Unavailable lights no longer carry a separate exclamation badge. They use `mdi:lightbulb-outline` in a muted neutral colour, preserving the disabled semantics through the existing state text and accessible control state.
- Validation passed with 80 frontend and 22 backend tests, ESLint, strict TypeScript, Ruff, package-structure validation and a production build. Live Home Assistant validation confirmed the final injected bundle computes the unavailable glyph at `rgb(154, 168, 184)` with a 7% white icon-container edge, renders no warning badge and visibly softens the wallpaper behind the Lights app. No light command or configuration change was made.
- HomeOS 0.4.12 allows the capability row's decorative pulse pseudo-elements to overflow their layout cell, preventing the outward ring from being cut off on its left edge while leaving the visible glyph and control alignment unchanged.
- Live validation on Hue Go Martin confirmed the complete ring is visible and all four capability rows use the corrected overflow behavior; no light command was issued.

## Increment 7 — reconciled confirmation and self-contained details

- HomeOS 0.4.13 performs a fresh authenticated `get_states` reconciliation before a 10-second confirmation timeout becomes an error. A successful command whose pushed panel snapshot was missed or delayed now adopts the authoritative fresh entity state; actual service rejection still fails immediately and a genuinely mismatched fresh state still produces the error pulse.
- Light details now include a capability-independent power switch with the same pending, confirmed and error feedback as other controls. The Effect selector uses a custom chevron inset 24px from its edge.
- App-route wallpaper depth is reduced from 15px blur/82% saturation/18% veil to 9px/92%/10%; Reduced Glass uses 4px/96%, while Opaque remains solid.
- Validation passes with 82 frontend and 22 backend tests, ESLint, strict TypeScript, Ruff, package-structure validation and a production build. On Home Assistant 2026.12.2, Hue Go Martin's detail switch confirmed off → on and restored on → off through live state updates; the deployed filter and chevron offsets matched the intended values.

## Increment 8 — startup state semantics

- HomeOS 0.4.17 distinguishes startup restoration from settled device availability. A snapshot with at least 60% missing, `unavailable` or `unknown` lights is treated as house-wide recovery and all unresolved entities render as `Starting up…`, which describes the Home Assistant-wide condition rather than implying each light is independently connecting. There is deliberately no time cutoff: the neutral-blue pulse and busy state end only when the live snapshot genuinely settles below that threshold. Remaining unresolved entities then render as `No response`, preventing both an indefinite startup state and a transient house-wide failure flash. Fresh version keys superseded the intermediate 0.4.14–0.4.16 startup-state bundles during live refinement.
- Validation passes with 83 frontend and 22 backend tests plus all static and package gates. Live samples stayed at 29 Connecting/0 No response through 24 seconds of Home Assistant restoration, then transitioned directly at 36 seconds to 0 Connecting/10 No response/21 live without an intermediate failure frame.
- The 0.4.17 live wording check rendered 29 `Starting up…` and zero No response states during recovery, with `aria-busy`, disabled interaction and the neutral pulse intact.

## Increment 9 — trusted bundled app framework

- Before beginning Climate, HomeOS adds a typed app manifest, automatic build-time discovery and a shared lazy `AppHost`. Lights is the first migrated app: the shell no longer imports it or contains a Lights route, and future bundled apps require no shell edit.
- The host owns loading, failure isolation and safe navigation. Metadata continues to feed launchers, folders, badge preferences, Control Centre and Devices policies. Settings and Devices remain privileged system apps.
- ADR 0022 and `docs/APP_SDK.md` define the authoring contract and a minimal package template. In accordance with the source-of-truth security requirement, this framework loads only reviewed code bundled into HomeOS; it is not a runtime third-party script loader.
- App manifests also own their launcher glyph, foreground, gradient and optional shadow colours. Every launcher surface consumes those tokens, so a plugin's visual identity requires no shell CSS.
- Validation passes with 85 frontend and 22 backend tests, ESLint, strict TypeScript, Ruff, package-structure validation and a production build. Live Home Assistant validation confirmed the discovered Lights module opens through the generic host with Home and Manage navigation intact; no device command was sent.
- HomeOS 0.4.19 live validation additionally confirmed the Lights manifest—not shell CSS—produces its yellow gradient, cream foreground and shadow consistently before the hosted app opens.

## Increment 10 — Climate SDK proof

- Climate is added only through its auto-discovered app manifest; no shell, launcher, Control Centre or Devices route is changed. It uses the new shared entity-collection and confirmed-action hooks rather than copying Home Assistant connection logic.
- The first functional increment groups climate entities by HA area, reports active counts and startup/unavailable states, displays HA-provided current/target temperatures and units, and opens a liquid-glass detail sheet with a large target display and accessible decrease/increase controls.
- Target changes use the entity's actual `min_temp`, `max_temp` and `target_temp_step`, call `climate.set_temperature`, disable repeated input while pending, reconcile from subscribed state, and authoritatively refresh before timeout failure.
- HVAC modes, fan/swing/presets, humidity, fan entities, zones, favourites, search, history and group controls remain outstanding and are not represented as complete. SDK gaps discovered by Climate are recorded in `docs/APP_SDK.md` and `docs/ISSUES.md`.
- The recommended layout now presents Lights as a normal labelled home-screen app. New layouts omit it from the dock, and the exact legacy three-item recommended dock is non-destructively normalised to Climate and Switches while custom dock selections remain untouched.
- Dock members are removed before responsive grid projection, so hidden dock references no longer leave the first visible launcher starting several cells into a row.
- Local validation passes with 86 frontend and 22 backend tests, ESLint, strict TypeScript, Ruff, package-structure validation and a production build.
- HomeOS 0.4.21 live validation on 2026-12-16 confirmed five real climate entities grouped by HA area, actual Celsius current/target values, active and unavailable states, and the generic app host navigation. No climate command was sent. The live launcher placed Lights at grid row 1, column 1 with its label and badge; the dock contained Climate and Switches only.
- A first live Climate detail check exposed that app-frame and bottom-sheet CSS still belonged to Lights. Version 0.4.22 moves those presentation contracts into the shared SDK components and gives active Climate cards the same white, high-contrast state treatment as active Lights cards.
- Live 0.4.22 validation at a 511×868 viewport confirmed the Climate backdrop is fixed to the complete viewport at z-index 30 with blur, the liquid-glass sheet is visible above it, and the dialog retains its accessible name. All live climate devices were off or unavailable during this check, so the active visual is covered by the component state test and CSS contract rather than by changing a household thermostat.
- Version 0.4.23 aligns Climate with the Lights card contract: single click sends confirmed `climate.turn_on`/`turn_off`, long press or Shift+Enter opens controls, and pending input is disabled. The detail sheet uses the entity's temperature range and step in a large arc, plus only the `hvac_modes` supplied by HA; target and mode changes reconcile from subscribed state before success.
- Live 0.4.23 validation at 511×868 confirmed the fixed overlay, 430px responsive arc, real Bedroom Aircon range of 8–30°C, and six HA-provided modes (Auto, Cool, Dry, Fan only, Heat and Off). Shift+Enter opened controls without sending a service call; real power/mode/target actuation was deliberately not performed.
- Version 0.4.24 completes the arc interaction: pointer dragging previews stepped values and sends one confirmed temperature request on release, while a visually hidden native range preserves keyboard and assistive-technology operation. Browser validation dragged the mock target from 22°C to 30.5°C and confirmed the card, dial and accessible value reconciled together. Current temperature is now inside the dial; HA-provided HVAC modes use conventional icon buttons, while `off` is deliberately excluded because power remains the separate single-click card action.
- The extended Climate sheet also retains a dedicated confirmed Power switch, matching the Lights detail contract without conflating power with operating mode.
- Live 0.4.24 validation on the real Bedroom Aircon confirmed the off Power switch, an accessible 25°C slider, and exactly the five non-power HA modes Auto, Cool, Dry, Fan only and Heat with their conventional glyphs. No service call was sent.
- Version 0.4.25 unifies rendered arc and knob geometry and fixes angular dead-zone clamping. Three focused regression tests cover the lower gap, upper gap and midpoint; an interactive mock drag beyond the lower-left endpoint remained at the advertised minimum rather than jumping to maximum. Live HA inspection confirmed the Gree integration itself currently advertises 8–30°C; HomeOS continues to consume that capability metadata, and the owner is correcting the integration's model-specific floor separately.
- Live 0.4.25 inspection confirmed the real 25°C knob is centred on the corrected shared arc path. The real control was not dragged; service-affecting endpoint behaviour remained confined to the mock validation.
- Version 0.4.27 changes the Climate scale to a true horizontal cool-blue-to-warm-orange gradient, so the complete right endpoint reads hot. Live HA metadata now reports the owner-corrected Bedroom Aircon range of 16–30°C at 1°C steps, and HomeOS consumed it automatically without an entity-specific override.
- Version 0.4.28 makes the missing arc segment a gesture-level hard stop: an interactive mock drag from minimum straight across the gap remained at minimum rather than reaching maximum. The visible notched Mode legend is removed while the fieldset retains an accessible group name.
- Live 0.4.28 validation confirmed the visually unlabelled mode surface while its legend remains available to accessibility APIs. The corrected horizontal blue-to-orange scale and 16–30°C metadata rendered together; no real climate command was sent.
- Version 0.4.29 fixes a shared SDK recovery defect exposed after Core restart: entity collections re-resolve display metadata on subscribed state revisions, so an entity ID shown during startup is replaced by its late-arriving HA friendly name without a reload. A focused hook regression test covers this sequence.
- Version 0.4.30 adds shared device identity metadata to Climate and Lights detail sheets. The understated eyebrow above each friendly name prefers device-registry manufacturer/model values, avoids repeated brands, falls back to the entity integration, and remains absent when HA supplies no trustworthy identity.
- Version 0.4.31 corrects a Lights stylesheet specificity collision that allowed generic control-button rules to inflate its power switch. Lights and Climate now use the same 54×32 switch geometry.
- Version 0.4.32 adds 2px more breathing room between shared device identity eyebrows and friendly-name headings in Climate and Lights.
- Version 0.4.33 adds a capability-driven Climate fan control. Standard `auto` is presented as an independent switch; remaining HA-advertised `fan_modes` become equally spaced manual slider stops, with the fan glyph carrying pending/error feedback, reduced-motion handling, and accessible value text.
- Live 0.4.33 validation against Bedroom Aircon confirmed Auto was independently off, the current manual value was Low, and the Gree entity's five manual modes rendered as five endpoint-aligned stops. This session was read-only; no real fan command was sent.
- Version 0.4.34 refines the fan control into a compact header-and-track layout: glyph, `Fan speed` and current status form one identity group; Auto sits opposite; the manual track spans the full second row and visually recedes while Auto reports `Automatic`.
- Live 0.4.34 visual validation confirmed the compact fan header, Low status, five full-width manual stops and independent Auto switch rendered correctly on Bedroom Aircon. No real device command was sent.
- Version 0.4.35 makes Climate card icon selection capability-aware: registry/state icons win, HVAC entities fall back to `mdi:air-conditioner`, thermostat-only entities retain `mdi:thermostat`, and the glyph receives an explicit centred 28px box.
- Live 0.4.35 validation confirmed Bedroom Aircon renders the air-conditioner glyph and that its 28×28 glyph box and circular container share the exact same centre point.
- Version 0.4.36 carries the same `mdi:air-conditioner` glyph into the Climate app manifest, keeping its home-screen launcher consistent with HVAC cards.
- Live 0.4.36 validation confirmed the Climate dock launcher renders the air-conditioner glyph with the existing warm app-icon theme.
- Version 0.4.37 recalibrates launcher sizing below 600px after direct iOS comparison: Small/Medium/Large become 64/78/90px, MDI glyphs scale with their containers, labels and badges rise proportionally, and the four-column row rhythm remains approximately unchanged by trading row gap for icon occupancy. Widget spans are unchanged.
- Live 0.4.37 validation at a 430×932 CSS-pixel phone viewport confirmed Medium launchers render at 78px—matching the approximately 80px iOS reference—while four columns, labels, badges, the 2×2 clock widget and dock remain usable without overlap.
- Version 0.4.38 changes the sub-600px layout from flexible cell tracks to launcher-width tracks with distributed gutters. Widgets consume those same tracks and derive aspect ratio from their responsive column/row spans, aligning their visible edges with launcher edges; narrower 399px and 359px breakpoints reduce all three icon sizes safely.
- Version 0.4.39 removes the remaining launcher-wrapper centring inset on phone grids by anchoring app artwork and folders to the start of their exact-width tracks. This makes the first and last visible widget edges coincide with the corresponding launcher edges.
- Version 0.4.40 compensates for a measured 6px host-rendering offset that remained despite `justify-self:start`; the adjustment applies only below 600px and only to launcher/folder artwork, not labels, widgets or dock geometry.
- Live 0.4.40 measurement at 430×932 confirmed exact shared edges: the 2×2 clock widget measured 20–202px, while its corresponding first two launcher artworks measured 20–98px and 124–202px. The widget remained square at 182×182px.
- Version 0.4.41 replaces phone `space-between` distribution with a fixed 16px column gutter. `columnsForWidth` now considers viewport width plus Small/Medium/Large launcher size, fitting 3–6 phone columns as space permits; tests cover 3 columns at 430px/Large, 4 at 430px/Medium, 5 at 500px/Medium and 6 at 599px/Medium.
- Live 0.4.41 validation in the Home Assistant panel measured five 78px Medium tracks with an invariant 16px column gap. The 2×2 clock widget measured 172px wide (`78 + 16 + 78`) and shared the same launcher-track edges, confirming that additional room adds a column rather than stretching gutters.
- Version 0.4.42 applies the same measured 6px phone host-offset compensation to launcher labels as to their icon or folder artwork, preserving visual centring without changing fixed track and widget geometry.
- Version 0.4.43 replaces the exposed editor workbench with a launcher-native rearrangement mode. The existing Edit entry now shows subtle alternating jiggle animation (with a reduced-motion outline fallback), keeps pointer drag and grid snapping on the home surface, exposes contextual Undo only after changes, and saves/exits through a top Done checkmark. Advanced page, launcher, folder, widget and appearance tools are isolated behind a `＋` customisation control.
- Live 0.4.43 validation confirmed `launcher-jiggle` is active, the edit bar occupies a separate 44px row above the first launcher, no advanced editor panel is mounted before `＋` is selected, and accessible drag guidance remains available while measuring only 1×1px with hidden overflow.
- Version 0.4.44 replaces pointer-up rectangle division with the spatial drag model in ADR 0023: measured rendered tracks resolve the destination continuously; a lifted launcher follows the pointer; the exact accepted cell receives an outline; same-sized occupants preview displacement into the vacated slot; incompatible widget collisions are rejected; and the Dock exposes an insertion placeholder for moves in either direction.
- Live 0.4.44 validation in the Home Assistant panel confirmed that dropping Lights on occupied Cameras exchanged their visible cells, Devices inserted between the two existing Dock favourites, and Climate moved from the Dock onto the occupied Settings cell while Settings moved into the vacated position. Each completed gesture cleared its preview and created one unsaved layout change; the panel was reloaded without choosing Done, so the household layout was not altered by validation.
- Version 0.4.45 replaces the lossy four-column inverse mapping with a persisted twelve-column canonical grid. Legacy layouts are scaled without changing their visible arrangement, while five- and six-column screens can now represent intermediate empty cells precisely: moving Cameras into the empty cell beside it no longer displaces Access. One-cell destination outlines are square and widget outlines retain their declared aspect ratio.
- Live 0.4.45 validation moved Lights one rendered track into an empty cell on the deployed responsive grid; Sensors, Access and every other launcher retained their original cells. The injected destination rule reports a 1:1 aspect ratio for one-cell launchers. The validation-only move was discarded by reload without choosing Done, and the owner's separate unsaved editing tab was not reloaded or modified.
- Version 0.4.46 resolves occupied responsive cells by the projected occupant's stable ID before applying displacement. This preserves 0.4.45's precise empty-cell behaviour while ensuring a deliberate drop over Access uses Access's exact canonical coordinate and moves it into the dragged launcher's vacated cell.
- Live 0.4.46 validation dropped Cameras from rendered column 4 onto Access in column 5. Cameras finished in column 5 and Access moved into Cameras' vacated column 4; the validation-only swap was discarded by reload without choosing Done.
- Version 0.4.47 replaces pairwise swapping with row-major insertion. When a launcher is dragged right, intervening one-cell launchers shift left toward the vacated cell; dragging left shifts them right. A shift crossing a row boundary uses the preceding row end or following row start, while a widget or incompatible item blocks the insertion rather than causing an unrelated vertical jump. This follows Apple's documented wait-for-rearrangement Home Screen model and collection insertion-placeholder guidance.
- Live 0.4.47 validation created a one-cell gap between Cameras and Access, then dropped Cameras over Access. Cameras entered Access's column while Access shifted exactly one cell left into the gap instead of swapping back to Cameras' distant source. Focused layout-engine tests cover both right-edge-to-next-row and left-edge-to-previous-row wrapping. The validation-only arrangement was discarded by reload without choosing Done.
- Version 0.4.48 makes launchers behave as indivisible native-style touch targets: browser text selection, copy callouts, image dragging and tap-highlight flashes are suppressed across glyphs and labels. Normal mode retains manipulation gestures, while edit mode explicitly reserves pointer movement for HomeOS drag-and-snap; keyboard focus styling remains unchanged.
- Live 0.4.48 deployment passed `ha core check`; Home Assistant 2026.12.2 recovered successfully and the HTTPS endpoint returned 200. Inspection of the installed bundle confirmed the touch selection, callout and tap-highlight safeguards are present. Physical-device feel remains an owner-facing validation item because desktop automation cannot reproduce the operating system's touch callout exactly.
