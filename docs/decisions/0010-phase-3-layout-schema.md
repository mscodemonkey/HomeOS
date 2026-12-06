# ADR 0010: Profile-owned Phase 3 layout schema

Date: 2026-12-06

## Status

Accepted for the Phase 3 foundation.

## Context

Phase 3 requires pages, folders, widgets, a dock, appearance preferences and Control Centre customisation to survive reloads and Home Assistant restarts. These features must remain presentation-only, preserve Phase 2 discovery configuration and eventually support independent profile/display layouts.

## Decision

Extend the existing profile object in schema 3 with `appearance`, `homeScreen` and `controlCentre`. A home screen contains one or more stable-ID pages; each page owns stable-ID app, folder or widget items with integer logical grid positions. The dock references existing item IDs rather than duplicating item configuration.

Use an explicit schema 2-to-3 migration and validate all writes in the Home Assistant backend. Keep collision and responsive projection logic out of storage; a pure shared layout engine will own those rules in the next increment.

## Consequences

- Phase 2 configuration and revision history migrate without silent loss.
- Widget instances can be independently configured even when they share a widget type.
- The dock cannot contain orphaned configuration.
- Display-specific layout variants remain a later extension of this profile-owned foundation; schema 3 does not falsely claim Phase 7 profile/display management is complete.
