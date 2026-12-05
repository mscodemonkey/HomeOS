# ADR 0006: Phase 2 profile-aware configuration model

## Status

Accepted on 2026-12-05.

## Decision

Extend the server-side configuration to schema 2 with a profile map, one active profile, a new-device policy, explicit per-entity presentation overrides and manual virtual groups. Migrate schema 1 in memory before validation, preserve its revision and diagnostic note, and persist schema 2 on the next authorised write.

Entity overrides initially store inclusion, optional display name and order. Groups store stable HomeOS IDs, names and entity IDs. Home Assistant registries remain read-only inputs. Writes remain admin-only until per-user ownership rules and authenticated profile selection are implemented.

## Consequences

- Existing installations upgrade without losing Phase 0 evidence.
- The model can add app-specific inclusion rules and stable registry references without replacing the profile envelope.
- Phase 2 must still implement rule precedence, recovery and new-device detection before its gate passes.
- A non-admin can inspect shared presentation configuration but cannot change it.
