# ADR 0007: Stable entity references alongside entity IDs

## Status

Accepted — 2026-12-05

## Context

Home Assistant entity IDs can be renamed. HomeOS configuration keyed only by an entity ID would then lose the connection to presentation overrides, app selections and virtual-group membership. Deleted entities must also remain identifiable rather than disappearing silently.

## Decision

Store a reference for each configured entity containing its last known entity ID and, when the registry provides them, the Home Assistant platform and unique ID. Keep the original configured entity ID as the HomeOS configuration key so existing configuration is not rewritten merely because Home Assistant renamed an entity.

At discovery time, prefer an exact entity-ID match. If it is absent, resolve the current entity by the platform and unique-ID pair. Never guess by display name, device, area or a partially matching identifier. Preserve unresolved references and show them in a missing-entities surface.

Backfill references for existing configured selections when the manager loads. They become authoritative only after a normal revision-checked configuration save.

## Consequences

- Overrides, app selections and group membership can follow supported registry renames.
- Integrations that do not expose a stable platform/unique-ID pair retain entity-ID behavior and cannot be safely auto-reconnected.
- Deleted entities remain recoverable configuration records.
- A replacement-selection workflow remains required before the Phase 2 gate can close.
