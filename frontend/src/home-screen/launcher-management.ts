import type { HomeScreenConfiguration, HomeScreenItem } from "../core/services/adapter";
import { placeAtNearestSlot } from "./layout-engine";

export function addAppLauncher(configuration: HomeScreenConfiguration, pageId: string, id: string, appId: string, columns: number): HomeScreenConfiguration {
  if (configuration.pages.some((page) => page.items.some((item) => item.type === "app" && item.appId === appId))) return configuration;
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  if (!page) return configuration;
  const preferred = { x: 0, y: page.items.reduce((max, item) => Math.max(max, item.position.y + item.position.height), 0), width: 1, height: 1 };
  const item: Extract<HomeScreenItem, { type: "app" }> = { id, type: "app", appId, position: preferred };
  return replacePage(configuration, pageId, [...page.items, placeAtNearestSlot(page.items, item, preferred, columns)]);
}

export function removeAppLauncher(configuration: HomeScreenConfiguration, itemId: string): HomeScreenConfiguration {
  const target = configuration.pages.flatMap((page) => page.items).find((item) => item.id === itemId);
  if (!target || target.type !== "app") return configuration;
  return {
    ...configuration,
    dock: configuration.dock.filter((id) => id !== itemId),
    pages: configuration.pages.map((page) => ({
      ...page,
      items: page.items
        .filter((item) => item.id !== itemId)
        .map((item) => item.type === "folder" ? { ...item, appIds: item.appIds.filter((appId) => appId !== target.appId) } : item)
        .filter((item) => item.type !== "folder" || item.appIds.length > 0),
    })),
  };
}

export function setDockMembership(configuration: HomeScreenConfiguration, itemId: string, included: boolean, maximum = 6): HomeScreenConfiguration {
  const item = configuration.pages.flatMap((page) => page.items).find((candidate) => candidate.id === itemId);
  if (!item || item.type !== "app") return configuration;
  const exists = configuration.dock.includes(itemId);
  if (included === exists || (included && configuration.dock.length >= maximum)) return configuration;
  return { ...configuration, dock: included ? [...configuration.dock, itemId] : configuration.dock.filter((id) => id !== itemId) };
}

function replacePage(configuration: HomeScreenConfiguration, pageId: string, items: HomeScreenItem[]): HomeScreenConfiguration {
  return { ...configuration, pages: configuration.pages.map((page) => page.id === pageId ? { ...page, items } : page) };
}
