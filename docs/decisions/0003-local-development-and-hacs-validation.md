# ADR 0003: Local deployment during development

## Status

Accepted for Phase 0 on 2026-12-05.

## Context

HomeOS must eventually install through HACS, but the household test instance currently uses a directly deployed development copy. Installing the same private repository through HACS would replace or conflict with that working path while code is changing rapidly.

## Decision

Use direct local deployment for development and live validation until launch preparation. Treat a clean hosted HACS action as the Phase 0 packaging gate. Perform the end-user HACS custom-repository installation flow during the release phase, before publication, when installation and upgrade documentation are ready.

## Consequences

- Phase 0 validates repository shape, brand assets, manifest metadata, and HACS rules without introducing a second owner for the live integration directory.
- Local deployment is not evidence that an independent user can install HomeOS; that remains a release-phase exit criterion.
- HACS installation, upgrade, rollback, and removal tests must pass before public launch.
