# ADR 0013: Folder membership preserves app launchers

Date: 2026-12-06

## Status

Accepted

## Context

Folders are presentation groupings. Removing a folder or membership must not recreate launchers with new IDs, lose their positions, uninstall an app or alter its configuration.

## Decision

An app launcher remains a stable item on its page while its app ID is listed in one folder on that page. Rendering hides member launchers from the page grid and exposes them inside the folder. Removing membership or deleting the folder reveals the original launcher unchanged.

Folder members must reference app items on the same page, an app may belong to only one folder per page, and dock items cannot be folder members. These invariants are enforced in both editor operations and server-side storage validation.

## Consequences

- Folder deletion is lossless and does not need to reconstruct app items.
- Member launchers retain stable IDs, positions and future per-launcher configuration.
- The persisted page may contain hidden member items that are intentionally excluded before responsive projection.
