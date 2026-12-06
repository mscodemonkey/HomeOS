import type { HomeScreenConfiguration, HomeScreenPage } from "../core/services/adapter";
import { placeAtNearestSlot } from "./layout-engine";

export function addPage(configuration: HomeScreenConfiguration, id: string, name: string): HomeScreenConfiguration {
  const trimmed = name.trim();
  if (!trimmed || configuration.pages.some((page) => page.id === id)) return configuration;
  return { ...configuration, pages: [...configuration.pages, { id, name: trimmed, items: [] }] };
}

export function renamePage(configuration: HomeScreenConfiguration, pageId: string, name: string): HomeScreenConfiguration {
  const trimmed = name.trim();
  if (!trimmed) return configuration;
  return { ...configuration, pages: configuration.pages.map((page) => page.id === pageId ? { ...page, name: trimmed } : page) };
}

export function reorderPage(configuration: HomeScreenConfiguration, pageId: string, direction: "left" | "right"): HomeScreenConfiguration {
  const index = configuration.pages.findIndex((page) => page.id === pageId);
  const target = direction === "left" ? index - 1 : index + 1;
  if (index < 0 || target < 0 || target >= configuration.pages.length) return configuration;
  const pages = [...configuration.pages];
  [pages[index], pages[target]] = [pages[target]!, pages[index]!];
  return { ...configuration, pages };
}

export function moveItemBetweenPages(configuration: HomeScreenConfiguration, itemId: string, sourcePageId: string, targetPageId: string, columns: number): HomeScreenConfiguration {
  if (sourcePageId === targetPageId) return configuration;
  const source = configuration.pages.find((page) => page.id === sourcePageId);
  const target = configuration.pages.find((page) => page.id === targetPageId);
  const item = source?.items.find((candidate) => candidate.id === itemId);
  if (!source || !target || !item || configuration.dock.includes(itemId)) return configuration;
  const placed = placeAtNearestSlot(target.items, item, item.position, columns);
  return {
    ...configuration,
    pages: configuration.pages.map((page) => page.id === sourcePageId
      ? { ...page, items: page.items.filter((candidate) => candidate.id !== itemId) }
      : page.id === targetPageId ? { ...page, items: [...page.items, placed] } : page),
  };
}

export function deletePage(configuration: HomeScreenConfiguration, pageId: string, columns: number): HomeScreenConfiguration {
  if (configuration.pages.length <= 1) return configuration;
  const removed = configuration.pages.find((page) => page.id === pageId);
  const remaining = configuration.pages.filter((page) => page.id !== pageId);
  if (!removed || remaining.length === configuration.pages.length) return configuration;
  const destination = remaining[0]!;
  const merged = removed.items.reduce<HomeScreenPage>((page, item) => ({
    ...page,
    items: [...page.items, placeAtNearestSlot(page.items, item, item.position, columns)],
  }), destination);
  return { ...configuration, pages: remaining.map((page) => page.id === destination.id ? merged : page) };
}
