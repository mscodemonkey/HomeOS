# ADR 0015: Entity widgets bind through the shared adapter

Date: 2026-12-06

## Status

Accepted

## Context

Widgets need live Home Assistant state without opening their own connections or embedding registry assumptions. Configuration must remain stable and recoverable when an entity is temporarily unavailable, removed or renamed.

## Decision

Entity-bound widgets store an entity ID and optional presentation name, then resolve current state through the shared authenticated `HomeAssistantAdapter`. The shell's existing state subscription drives updates. Widget definitions declare an entity predicate so the editor only offers compatible current entities; Generic Entity deliberately accepts any entity.

An empty selection is valid so an incomplete widget remains editable. Missing, unknown and unavailable entities render explicit non-interactive states rather than disappearing. Units come only from Home Assistant's `unit_of_measurement` attribute and are never inferred. Phase 3 read-only widgets do not make service calls.

## Consequences

- Widgets share connection, authentication and lifecycle behavior with the rest of HomeOS.
- Persisted configuration survives temporary entity absence and remains removable or replaceable.
- Entity IDs are not hard-coded, and no integration-specific device assumptions enter presentation code.
- Interactive light, climate and scene widgets can build on this binding while adding capability-aware service controls separately.
