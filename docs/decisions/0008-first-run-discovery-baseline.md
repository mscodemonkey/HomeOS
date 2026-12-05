# ADR 0008: Separate the first discovery baseline from new-device policy

- Status: Accepted
- Date: 2026-12-05

## Context

HomeOS must apply a user-selected policy to entities that appear after setup without presenting every existing Home Assistant entity as newly discovered. Entity IDs can also change, so identity cannot rely exclusively on the current ID.

## Decision

The first successful registry snapshot becomes the profile's discovery baseline and creates no per-entity overrides. Later snapshots compare entities with that baseline using Home Assistant platform and unique ID when both are available, falling back to entity ID otherwise.

Subsequent entities follow one of three profile policies: automatically include and acknowledge them, ask for an explicit include/exclude decision, or acknowledge them with an excluded override. Existing overrides always win and are never reset by discovery reconciliation.

The baseline is persisted as compact entity references in the revision-checked HomeOS configuration. HomeOS does not write to Home Assistant registries.

## Consequences

- Existing installations avoid a false flood of new-device prompts during upgrade.
- Renamed entities retain identity where Home Assistant provides stable registry identifiers.
- The stored baseline grows with acknowledged entities and is capped by backend validation.
- An admin must save the initialized baseline for it to survive reload; non-admin sessions remain read-only.
