# Phase 2 — Discovery and Configuration status

Last updated: 2026-12-05 (Australia/Brisbane)

**Gate: IN PROGRESS — do not start Phase 3.**

## Exit criterion

Real entities can be included, excluded, renamed, reordered and regrouped entirely in HomeOS, with choices surviving reload and Home Assistant restart. Automatic, manual and rule inclusion, explicit exclusion precedence, new-device policy, registry-safe stable references, validation and migration must also be proven.

## Completed foundation

- Schema 2 configuration adds an active profile, new-device policy, entity overrides and independent HomeOS virtual groups.
- Explicit schema-1-to-schema-2 migration preserves the diagnostic note and revision while introducing a default profile.
- Backend validation limits profile, override and group shapes, rejects invalid active profiles, validates entity IDs, deduplicates group membership and retains optimistic revision checks.
- Typed registry records replace unstructured arrays at the frontend boundary.
- Entity management provides search, All/Included/Excluded filters, per-entity inclusion, HomeOS-only display names, ordering controls, group creation and group membership.
- Non-admin sessions can inspect the resolved configuration but cannot write it; backend admin enforcement remains authoritative.
- The UI renders at most 250 entity rows and 100 membership choices per expanded group in this first slice to keep a large live installation responsive. Proper list virtualisation remains outstanding.

## Task list

- [x] Define profile-aware schema 2 and explicit migration from Phase 0/1 storage.
- [x] Add backend schema validation and migration tests.
- [x] Add searchable real-entity management foundation.
- [x] Add explicit include/exclude and presentation-only rename/order controls.
- [x] Add independent manual virtual groups and membership controls.
- [x] Preserve admin permission enforcement and revision conflict handling.
- [x] Validate schema migration and live registry rendering on the household instance.
- [ ] Validate admin save, browser reload and Home Assistant restart persistence.
- [ ] Add app-specific automatic/manual/rules inclusion and explicit-exclusion precedence.
- [ ] Add area, floor, label, domain, device-class and capability filters.
- [ ] Add bulk actions, filtered-result selection and previewable rules.
- [ ] Add stable registry references and renamed/deleted entity recovery.
- [ ] Implement first-run discovery separately from subsequent new-device policy.
- [ ] Add unavailable filtering and reset-individual-override actions.
- [ ] Add large-list virtualisation and a 2,000-entity performance fixture.
- [ ] Complete responsive/accessibility inspection and live persistence evidence.

## Scope boundary

The manager changes HomeOS presentation configuration only. It never writes Home Assistant entity, device, area, floor or label registries. Home-screen editing, widgets and production application controls remain later-phase work.

## Live validation record — 2026-12-05

- Deployed HomeOS 0.2.1, passed `ha core check`, restarted Core, and authenticated as the standard non-admin Phase 0 test user.
- Schema 1 loaded through the explicit schema 2 migration without losing the saved diagnostic note or preventing the shell from mounting.
- The manager retrieved all 1,417 permission-visible entity registry entries and rendered the first 250 rows while reporting the full result count.
- Search, All/Included/Excluded controls, virtual-group surface, rename fields, inclusion state, ordering controls and save action rendered with correct read-only semantics for the non-admin user.
- Live admin mutation and restart persistence remain intentionally open because the active validation session is non-admin. No Home Assistant registry data was modified.
