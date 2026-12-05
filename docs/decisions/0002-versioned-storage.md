# ADR 0002: Versioned server-side storage with revisions

- Status: accepted for Phase 0 validation
- Date: 2026-12-05

## Context

HomeOS requires configuration persistence, migration, recovery, and conflict detection. Browser local storage cannot be the authoritative store.

## Decision

Use Home Assistant's `Store` helper with a versioned envelope containing `schemaVersion`, monotonically increasing `revision`, and configuration. Updates include the expected revision and fail on conflicts. The Phase 0 schema accepts only a bounded diagnostic note; later schemas must be introduced through explicit migrations.

## Consequences

Writes are authenticated and survive frontend reloads/HA restarts. Multiple clients cannot silently overwrite each other. Phase 0 still needs restart evidence on a real instance.
