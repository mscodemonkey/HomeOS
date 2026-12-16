# ADR 0022: Trusted bundled app framework

## Status

Accepted — 2026-12-16.

## Context

Lights was wired directly into the shell. Repeating that pattern for Climate would require shell edits and duplicate routing, loading and error handling. The product specification also prohibits arbitrary third-party code execution initially.

## Decision

HomeOS apps are typed, build-time-discovered modules. Each app owns an `app.ts` manifest, launcher glyph and colour scheme, and lazy component loader. `import.meta.glob` discovers manifests; `AppHost` owns loading, error isolation and navigation props. The shell routes any registered executable app through the host and has no app-specific import, route or icon styling.

Settings and Devices remain privileged system apps. Placeholder catalogue entries can advertise planned apps without being executable. Runtime download or execution of unreviewed packages is explicitly excluded.

## Consequences

- Adding a bundled app requires no shell edit.
- App metadata continues to drive launcher, management and Control Centre surfaces.
- App code is lazy-loaded but shipped inside the reviewed HomeOS build.
- A future external ecosystem requires signing, permissions, compatibility and sandbox decisions before runtime loading can be considered.
