# ADR 0005: Phase 1 shell foundations

## Status

Accepted on 2026-12-05.

## Decision

Build the Phase 1 shell with dependency-light React and CSS custom properties. Keep navigation state local, derive visible app foundations from a single typed registry plus current entity domains, and retain the Phase 0 diagnostic surface as a settings route. Appearance changes remain temporary until the versioned profile configuration model is introduced.

## Consequences

- Shared presentation primitives exist before production apps.
- Tiles communicate foundation status and do not imply later-phase app functionality.
- The shell works with both injected Home Assistant and mock adapters.
- Phase 2 can replace local navigation and appearance state with persisted profile state without changing the adapter boundary.
