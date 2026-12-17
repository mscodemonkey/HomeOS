import type { AppDefinition } from "../apps/registry";
import type { HomeScreenConfiguration, HomeScreenItem } from "../core/services/adapter";

export const CANONICAL_COLUMNS = 12;
export const LEGACY_CANONICAL_COLUMNS = 4;

export function createDefaultHomeScreen(apps: AppDefinition[]): HomeScreenConfiguration {
  const preferredDockAppIds = new Set(["climate", "switches"]);
  const orderedApps = [...apps.filter((app) => !preferredDockAppIds.has(app.id)), ...apps.filter((app) => preferredDockAppIds.has(app.id))];
  const items: HomeScreenItem[] = orderedApps.map((app, index) => ({
    id: `app-${app.id}`,
    type: "app",
    appId: app.id,
    position: {
      x: Math.round(((index % LEGACY_CANONICAL_COLUMNS) / (LEGACY_CANONICAL_COLUMNS - 1)) * (CANONICAL_COLUMNS - 1)),
      y: Math.floor(index / LEGACY_CANONICAL_COLUMNS),
      width: 1,
      height: 1,
    },
  }));
  const preferredDock = [...preferredDockAppIds]
    .map((id) => `app-${id}`)
    .filter((id) => items.some((item) => item.id === id));
  return { pages: [{ id: "main", name: "Home", items }], dock: preferredDock, columns: CANONICAL_COLUMNS };
}
