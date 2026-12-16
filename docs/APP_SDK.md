# HomeOS bundled app SDK

## Status and trust boundary

Phase 4 supports **trusted, bundled apps** discovered at build time. HomeOS does not download or execute arbitrary third-party JavaScript. This preserves the product specification's security boundary while making an app independently authorable and reviewable. A separately installable runtime marketplace is not part of this phase.

## App package

Create a folder under `frontend/src/apps/<app-id>/` containing:

- `app.ts` — metadata and lazy module loader; discovered automatically by `apps/registry.ts`.
- `<Name>App.tsx` — the app component.
- app-owned CSS imported with `?inline`, so the Home Assistant custom panel remains a single deployable module.
- colocated tests or tests under `frontend/tests/`.

No shell route, launcher, Control Centre or Devices code needs editing.

```ts
// frontend/src/apps/example/app.ts
import { defineHomeOSApp } from "../framework/types";

export default defineHomeOSApp({
  id: "example",
  name: "Example",
  description: "A short launcher description",
  icon: "mdi:star",
  iconTheme: {
    foreground: "#ffffff",
    gradientStart: "#75d6ff",
    gradientEnd: "#3478f6",
    shadow: "#123d7555",
  },
  domains: ["sensor"],
  phase: 4,
  kind: "app",
  load: () => import("./ExampleApp").then((module) => ({ default: module.ExampleApp })),
});
```

```tsx
// frontend/src/apps/example/ExampleApp.tsx
import type { HomeOSAppProps } from "../registry";
import { AppFrame } from "../../components/AppFrame";

export function ExampleApp({ adapter, onBack, onManage }: HomeOSAppProps) {
  return <AppFrame title="Example" subtitle="0 items" onBack={onBack} actions={<button onClick={onManage}>Manage devices</button>}>
    <p>{adapter.mode === "home-assistant" ? "Connected" : "Mock mode"}</p>
  </AppFrame>;
}
```

## Contract

`HomeOSAppProps` supplies only the shared Home Assistant adapter and navigation callbacks. Apps must:

- use the adapter rather than creating a second HA connection;
- use central discovery, inclusion/exclusion, capability and presentation services;
- render loading, empty, error, unavailable and startup states;
- confirm commands from state, not service acceptance alone;
- preserve accessibility, reduced motion, responsive layouts and real HA units;
- avoid hard-coded entity IDs and registry mutation;
- inline app CSS for custom-panel delivery;
- add mock and real-instance validation records.

The manifest owns the launcher identity. `icon` accepts an HA `mdi:` glyph or a short text glyph. `iconTheme` supplies foreground and gradient colours plus optional tile and glyph shadows; launchers, folders, the dock and gallery all consume the same values without app-specific shell CSS.

## Host behavior

`AppHost` lazy-loads the app, provides a loading state, isolates render failures, and supplies a safe return-to-Home path. Metadata automatically feeds launcher discovery, folders, badge settings, Control Centre app selection and Devices inclusion policy.

## Shared app hooks

- `useAppEntities(adapter, appId, domains)` loads configuration and registries, applies the central inclusion policy, groups resolved entities by HA area, subscribes to updates, and reports loading/error/house-wide recovery.
- `useConfirmedAction(adapter, entityId)` runs a service request, waits for a caller-supplied state predicate, performs an authoritative timeout refresh, and exposes pending/error phases.

Climate is the first app authored solely against the SDK and these hooks. Lights predates them and should migrate in a focused follow-up.

## Recorded SDK follow-up

- Move app badge calculation out of the hard-coded `HomeScreen.badgeForApp` switch and into an optional manifest provider.
- Add declarative service/permission metadata before separately distributed apps are considered.
- Add shared search, favourites, history and partial-failure group-action primitives required by the Phase 4 exit criteria.
- Add an app-owned settings contribution point instead of bespoke settings routes.
- Add deep-link and navigation-state contracts for details/history screens.
- Migrate Lights entity loading and confirmed actions to the SDK hooks, then remove its duplicated implementations.
- Decide signing, compatibility, upgrade and sandbox policy before supporting packages not bundled with HomeOS.
