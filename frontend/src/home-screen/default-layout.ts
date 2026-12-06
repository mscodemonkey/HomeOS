import type { AppDefinition } from "../apps/registry";
import type { HomeScreenConfiguration, HomeScreenItem } from "../core/services/adapter";

export const CANONICAL_COLUMNS = 4;

export function createDefaultHomeScreen(apps: AppDefinition[]): HomeScreenConfiguration {
  const items: HomeScreenItem[] = apps.map((app, index) => ({
    id: `app-${app.id}`,
    type: "app",
    appId: app.id,
    position: {
      x: index % CANONICAL_COLUMNS,
      y: Math.floor(index / CANONICAL_COLUMNS),
      width: 1,
      height: 1,
    },
  }));
  const preferredDock = ["lights", "climate", "switches", "settings"]
    .map((id) => `app-${id}`)
    .filter((id) => items.some((item) => item.id === id));
  return { pages: [{ id: "main", name: "Home", items }], dock: preferredDock };
}
