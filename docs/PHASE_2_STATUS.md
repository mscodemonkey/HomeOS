# Phase 2 — Discovery and Configuration status

Last updated: 2026-12-06 (Australia/Brisbane)

**Gate: PASSED — Phase 2 exit criteria validated on 2026-12-06. Do not start Phase 3 without owner direction.**

## Exit criterion

Real entities can be included, excluded, renamed, reordered and regrouped entirely in HomeOS, with choices surviving reload and Home Assistant restart. Automatic, manual and rule inclusion, explicit exclusion precedence, new-device policy, registry-safe stable references, validation and migration must also be proven.

## Completed foundation

- Schema 2 configuration adds an active profile, new-device policy, entity overrides and independent HomeOS virtual groups.
- Explicit schema-1-to-schema-2 migration preserves the diagnostic note and revision while introducing a default profile.
- Backend validation limits profile, override and group shapes, rejects invalid active profiles, validates entity IDs, deduplicates group membership and retains optimistic revision checks.
- Typed registry records replace unstructured arrays at the frontend boundary.
- Entity management provides search, All/Included/Excluded filters, per-entity inclusion, HomeOS-only display names, ordering controls, group creation and group membership.
- Non-admin sessions can inspect the resolved configuration but cannot write it; backend admin enforcement remains authoritative.
- Entity and virtual-group membership lists retain the complete result set while rendering only a bounded visible window plus overscan.

## Task list

- [x] Define profile-aware schema 2 and explicit migration from Phase 0/1 storage.
- [x] Add backend schema validation and migration tests.
- [x] Add searchable real-entity management foundation.
- [x] Add explicit include/exclude and presentation-only rename/order controls.
- [x] Add independent manual virtual groups and membership controls.
- [x] Preserve admin permission enforcement and revision conflict handling.
- [x] Validate schema migration and live registry rendering on the household instance.
- [x] Validate admin save, browser reload and Home Assistant restart persistence.
- [x] Add app-specific automatic/manual/rules inclusion and explicit-exclusion precedence.
- [x] Add area, floor, label, domain, device-class and capability filters.
- [x] Add bulk actions, filtered-result selection and previewable rules.
- [x] Add stable registry references and renamed/deleted entity recovery.
- [x] Implement first-run discovery separately from subsequent new-device policy.
- [x] Add unavailable filtering and reset-individual-override actions.
- [x] Add large-list virtualisation and a 2,000-entity performance fixture.
- [x] Complete responsive/accessibility inspection and live persistence evidence.

## Scope boundary

The manager changes HomeOS presentation configuration only. It never writes Home Assistant entity, device, area, floor or label registries. Home-screen editing, widgets and production application controls remain later-phase work.

## Live validation record — 2026-12-05

- Deployed HomeOS 0.2.1, passed `ha core check`, restarted Core, and authenticated as the standard non-admin Phase 0 test user.
- Schema 1 loaded through the explicit schema 2 migration without losing the saved diagnostic note or preventing the shell from mounting.
- The manager retrieved all 1,417 permission-visible entity registry entries and rendered the first 250 rows while reporting the full result count.
- Search, All/Included/Excluded controls, virtual-group surface, rename fields, inclusion state, ordering controls and save action rendered with correct read-only semantics for the non-admin user.
- Live admin mutation and restart persistence remain intentionally open because the active validation session is non-admin. No Home Assistant registry data was modified.

## Policy-engine increment — 2026-12-05

- Added a pure discovery resolver for Automatic, Manual and Rules modes. Explicit exclusion precedes explicit selection, rules and automatic compatibility; incompatible entities are never automatically included.
- Added area, floor, label, domain and device-class filters backed by the live registries and state attributes.
- Added bulk include/exclude for filtered HomeOS overrides and bulk select/exclude for the active app.
- Added rule creation from current filters and a live resolved-entity count for each app policy.
- Added backend validation for app policies and rules, selection deduplication, and tests for precedence, multi-dimension matching, manual selection and incompatible entities.
- Deployed HomeOS 0.2.2, passed `ha core check`, restarted Core and verified the policy surface against all 1,417 permission-visible live entities.
- Confirmed Domain, Area, Floor, Label and Device class filters, the app and mode selectors, and the resolved Lights preview (31 entities) render from live Home Assistant data.
- Confirmed all policy mutations remain disabled for the standard non-admin test user while discovery and previews remain readable.

## Capability increment — 2026-12-05

- Added a central, pure capability resolver for lights, climate, fans, covers, locks, alarms, media players and battery/power/energy measurements.
- Capability discovery relies on entity domain and advertised state attributes; it does not infer brightness or colour support for on/off-only lights.
- Added capability filtering to entity management and capability requirements to persisted inclusion rules.
- Existing rules remain compatible because missing capability requirements validate as an empty list.
- Added resolver and policy tests, including multi-capability matching and the basic-light acceptance case.
- Deployed HomeOS 0.2.3, passed `ha core check`, restarted Core and verified the Capability selector and its 19 capability classes against the live 1,417-entity registry.

## Stable-reference increment — 2026-12-05

- Added entity references containing the last known entity ID plus Home Assistant platform and unique ID when available.
- Overrides, app selections and virtual-group membership resolve renamed entities through stable registry identity while retaining their original HomeOS configuration keys.
- Existing configured selections are backfilled from the current registry on manager load and persisted through the normal revision-checked save path.
- Missing/deleted references are preserved and displayed in a Needs attention section; HomeOS never guesses a replacement.
- A user-driven replacement workflow remains outstanding.
- Deployed HomeOS 0.2.4, passed `ha core check`, restarted Core and confirmed the reference-aware manager loads all 1,417 live registry entities without creating false missing-entity warnings.

## Recovery-controls increment — 2026-12-05

- Added an explicit replacement picker for missing entities, limited to the same entity domain and guarded by an explanation that replacement should represent the same logical device.
- Replacement retargets the stable reference while preserving the original HomeOS configuration key, overrides, app selections and virtual-group memberships.
- Added All/Available/Unavailable filtering and clear unavailable badges.
- Added per-entity Reset override, retaining a stable reference only when an app selection or group still depends on it.
- Deployed HomeOS 0.2.5, passed `ha core check`, restarted Core and verified the live Availability filter isolates 201 unavailable entities from the 1,417-entry registry with badges and read-only reset controls.

## New-device policy increment — 2026-12-05

- Added a first-run registry baseline so existing Home Assistant entities are accepted without generating a false new-device queue.
- Added post-baseline Auto include, Ask before including and Keep excluded until added policies. Existing per-entity overrides take precedence and are never reset by policy reconciliation.
- Stable platform and unique-ID identity prevents an entity rename from appearing as a new device; entity ID remains the fallback where stable identity is unavailable.
- Persisted and validated the discovery-initialized flag and compact known-entity references with schema migration defaults and a 5,000-entry backend limit.
- Added six focused frontend policy tests and backend persistence/validation coverage. The complete gate passes with 14 backend and 33 frontend tests.
- Deployed HomeOS 0.2.6, passed `ha core check`, restarted Core and verified the live standard-user surface against all 1,417 registry entries.
- Confirmed Ask before including is selected and read-only, existing entities remain included, and no first-run entities are incorrectly presented as needing a decision.
- Baseline persistence through an admin save and subsequent Home Assistant restart remains covered by the broader outstanding admin persistence validation.

## Large-list increment — 2026-12-05

- Replaced the 250-row entity and 100-choice group-membership truncation with shared windowed rendering over the complete filtered collections.
- The virtual list renders only the viewport plus four overscan rows, remains keyboard-scrollable and exposes item position and set-size metadata to assistive technology.
- Filtering resets the window to the beginning while bulk actions, application selection and ordering continue to operate on every matching entity.
- Added a deterministic 2,000-entity fixture spanning five domains, unavailable states and 20 areas.
- Added range-boundary and DOM-bound regression tests proving a 2,000-item list mounts 10 rows at the start and 14 while scrolling in the middle.
- Deployed HomeOS 0.2.7, passed `ha core check`, restarted Core and verified the live manager reports all 1,417 registry matches while mounting only 11 entity rows.
- Confirmed changing the live Domain filter to Light resets the virtual window, reports all 31 matching lights and keeps the mounted accessibility tree bounded to 11 rows.
- The integration bundle remains 92.72 KB compressed, below the product specification's proposed 500 KB compressed core target.

## Responsive and panel-style increment — 2026-12-05

- Fixed a live Home Assistant integration defect where route-level early returns removed the inline stylesheet from Manage and Diagnostics.
- Moved default, theme and glass-quality tokens onto HomeOS-owned shell and route roots so styling no longer depends on crossing Home Assistant's frontend tree boundary.
- Added route regression tests for stylesheet retention and root-level theme/glass attributes.
- Expanded visible keyboard focus treatment to inputs, selects and disclosure summaries alongside buttons and links; live keyboard navigation measured the focus indicator at 3 px with a 3 px offset.
- Deployed HomeOS 0.2.8, passed `ha core check`, restarted Core and inspected the authenticated non-admin manager at 390×844 and 768×1024.
- Confirmed a one-column phone filter layout, two-column tablet layout, correctly resolved glass surfaces (`rgba(17, 33, 55, 0.58)`), readable unavailable/read-only states and bounded virtual rows.
- The responsive and accessibility inspection was combined with the administrator persistence session below to close the remaining exit evidence.

## Admin persistence and closure validation — 2026-12-06

- Created and retained the owner-approved dedicated `HomeOS Validation Admin` account, and validated all administrator-only configuration writes through the authenticated Home Assistant panel at `https://haos.fd.thestevens.au/homeos`.
- HomeOS 0.2.9 fixed local ID creation for browsers where `crypto.randomUUID()` is unavailable, while retaining UUID use in secure contexts. Group and rule IDs remain local to HomeOS configuration.
- Renamed and excluded `light.hue_go_martin`, created an independent virtual group, added that entity as its member and saved revision 2. The name, exclusion and membership survived both a browser reload and a Home Assistant Core restart.
- HomeOS 0.2.10 added virtual-group rename and delete controls plus orphaned-reference cleanup. The live administrator session created, renamed and deleted the validation group entirely within HomeOS.
- Live ordering validation exposed a shared fallback-rank defect for entities without explicit order values. HomeOS 0.2.11 now derives a deterministic registry baseline and swaps both adjacent entities atomically.
- The corrected ordering moved `light.hue_go_martin` by exactly one adjacent position, saved revision 5 and survived a browser reload. Both generated order overrides were then reset and revision 6 restored the original order.
- The temporary entity rename, exclusion, group, membership and order overrides were removed. The final live configuration contains no Phase 2 validation group and `light.hue_go_martin` is included with its Home Assistant name and default order.
- Final local gates passed: 14 backend tests, 42 frontend tests, ESLint, strict TypeScript, mock build and integration build. The integration bundle is 93.19 KB compressed, below the proposed 500 KB compressed core target.
- Deployment passed `ha core check` before restart. Loading, filtered-empty, unavailable, read-only, save, error and bounded-list states remain covered by implementation and tests; phone and tablet inspection plus keyboard focus/reduced-motion behavior were validated in the preceding increment.
