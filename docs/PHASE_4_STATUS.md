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
