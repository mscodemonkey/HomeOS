# ADR 0012: Page deletion is non-destructive

Date: 2026-12-06

## Status

Accepted

## Context

Home-screen pages organise launchers, folders and widgets, but removing presentation structure must not uninstall an app or silently discard configured items. Dock entries may reference items owned by any page.

## Decision

Deleting a page moves all of its items into the first remaining page. Each item keeps its stable ID and configuration and is placed through the canonical collision engine. The final page cannot be deleted. Dock references remain unchanged because their target item IDs survive the merge.

Moving an item between pages is available only for non-dock items in this increment. Dock configuration will receive its own explicit editor so a page move cannot accidentally change persistent navigation.

## Consequences

- Page deletion cannot silently remove launchers, folders, widgets or dock targets.
- A delete operation may change item positions to avoid collisions.
- Users must explicitly remove an item or change the dock in later dedicated controls.
