# ADR 0016: Interactive surfaces rebase configuration and reconcile actions

Date: 2026-12-16

## Status

Accepted

## Context

Phase 3 introduces multiple configuration surfaces and direct Home Assistant actions. A Home Screen editor and Control Centre can remain open concurrently, while service success does not prove a physical device reached the requested state.

## Decision

Every configuration save first reads the latest server envelope, merges only the surface it owns, and writes with that latest revision. This preserves revision conflict protection without allowing one editor to overwrite changes made by another.

Interactive widgets and Control Centre controls use the shared authenticated adapter. They block duplicate submissions while pending, report service errors in text, never queue offline actions, and continue to derive displayed device state from Home Assistant updates. Unavailable or unknown targets disable commands. Climate controls use entity-provided target bounds and step values; brightness is exposed only when the capability resolver confirms support. Group controls deduplicate targets and operate only on compatible light entities.

## Consequences

- Home Screen, appearance and Control Centre changes can coexist without silent last-writer data loss.
- A “command sent” message is not presented as confirmed physical state.
- Capability and availability rules are shared rather than inferred from integration brands.
- Further editors must follow the same read-merge-revision-write pattern.
