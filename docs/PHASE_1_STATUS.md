# Phase 1 — Design System and Shell status

Last updated: 2026-12-05 (Australia/Brisbane)

**Gate: PASSED — do not start Phase 2 without owner direction.**

## Exit criterion

A navigable responsive mock interface demonstrating central tokens, appearance modes, shared glass surfaces, responsive navigation, app registry, settings shell, error isolation, transitions, reduced motion, and representative fixtures.

## Task list

- [x] Record Phase 0 closure and Phase 1 scope.
- [x] Define central design tokens and light/dark/system themes.
- [x] Implement Full, Reduced, and Opaque glass modes.
- [x] Implement desktop navigation rail and mobile bottom navigation.
- [x] Implement a single typed app registry and compatibility-derived app tiles.
- [x] Implement settings and preserved technical-diagnostics routes.
- [x] Add shell-level error boundary and accessible failure state.
- [x] Add representative mock fixtures for lights, sensors, battery, climate, switches, and an unavailable camera.
- [x] Add keyboard focus, minimum touch targets, reduced motion, and accessible navigation semantics.
- [x] Add shell navigation and appearance tests.
- [x] Complete lint, typecheck, unit tests, production/mock builds, and package validation.
- [x] Inspect responsive mock interface at mobile and desktop sizes.
- [x] Deploy the shell to the household test instance and verify authenticated mounting without Phase 0 regression.
- [x] Record final bundle size and outstanding accessibility/browser limitations.

## Validation record — 2026-12-05

- `ruff`, 8 Python tests, ESLint, strict TypeScript, 10 Vitest tests, mock build, integration build, and package validation passed.
- Mock production bundle: 592.23 kB raw / 151.13 kB gzip. Home Assistant integration bundle: 327.00 kB raw / 84.61 kB gzip, below the 500 kB compressed core target.
- Desktop inspection confirmed the navigation rail, four-column app grid, glass surfaces, connection status, and readable hierarchy. A 390×844 mobile inspection confirmed the bottom navigation, compact two-column app grid, and non-overlapping content.
- Deployed HomeOS 0.2.0 to the household instance, passed `ha core check`, restarted Core, and mounted the authenticated shell as the non-admin test user. The shell derived 10 available app foundations from live entity domains and reported Home Assistant connectivity.
- Settings navigation, System/Light/Dark modes, Full/Reduced/Opaque glass controls, and the preserved Phase 0 diagnostics route were reachable. Diagnostics still enforced the non-admin read-only configuration boundary and returned live registries.
- Automated semantic coverage includes labelled navigation, `aria-current`, `aria-pressed`, a skip link, visible focus, 44px targets, and reduced-motion CSS. Formal WCAG contrast auditing and the full required-browser matrix remain Phase 5 release work; no claim is made that those later gates are complete.

## Scope boundary

App tiles are registry/navigation foundations only. Discovery policies, app functionality, editable home-screen layouts, widgets, Control Centre, and persisted profiles are not Phase 1 features and must not be represented as complete.
