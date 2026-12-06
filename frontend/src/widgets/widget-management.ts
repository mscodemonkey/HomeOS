import type { HomeScreenConfiguration, HomeScreenItem } from "../core/services/adapter";
import { placeAtNearestSlot, resizeItem } from "../home-screen/layout-engine";
import type { WidgetDefinition } from "./registry";

type WidgetItem = Extract<HomeScreenItem, { type: "widget" }>;

export function addWidget(configuration: HomeScreenConfiguration, pageId: string, id: string, definition: WidgetDefinition, columns: number): HomeScreenConfiguration {
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  if (!page || page.items.some((item) => item.id === id)) return configuration;
  const preferred = { x: 0, y: page.items.reduce((max, item) => Math.max(max, item.position.y + item.position.height), 0), ...definition.defaultSize };
  const item: WidgetItem = { id, type: "widget", widgetType: definition.id, configuration: structuredClone(definition.defaultConfiguration), position: preferred };
  const placed = placeAtNearestSlot(page.items, item, preferred, columns);
  return replaceItems(configuration, pageId, [...page.items, placed]);
}

export function configureWidget(configuration: HomeScreenConfiguration, pageId: string, widgetId: string, nextConfiguration: Record<string, unknown>, definition: WidgetDefinition): HomeScreenConfiguration {
  if (!definition.validateConfiguration(nextConfiguration)) return configuration;
  return mapWidget(configuration, pageId, widgetId, (item) => ({ ...item, configuration: structuredClone(nextConfiguration) }));
}

export function resizeWidget(configuration: HomeScreenConfiguration, pageId: string, widgetId: string, width: number, height: number, definition: WidgetDefinition, columns: number): HomeScreenConfiguration {
  if (!definition.supportedSizes.some((size) => size.width === width && size.height === height)) return configuration;
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  if (!page) return configuration;
  const items = resizeItem(page.items, widgetId, width, height, columns) as HomeScreenItem[];
  return items.every((item, index) => item === page.items[index]) ? configuration : replaceItems(configuration, pageId, items);
}

export function removeWidget(configuration: HomeScreenConfiguration, pageId: string, widgetId: string): HomeScreenConfiguration {
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  if (!page || !page.items.some((item) => item.id === widgetId && item.type === "widget")) return configuration;
  return replaceItems(configuration, pageId, page.items.filter((item) => item.id !== widgetId));
}

function mapWidget(configuration: HomeScreenConfiguration, pageId: string, widgetId: string, update: (item: WidgetItem) => WidgetItem): HomeScreenConfiguration {
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  if (!page || !page.items.some((item) => item.id === widgetId && item.type === "widget")) return configuration;
  return replaceItems(configuration, pageId, page.items.map((item) => item.id === widgetId && item.type === "widget" ? update(item) : item));
}

function replaceItems(configuration: HomeScreenConfiguration, pageId: string, items: HomeScreenItem[]): HomeScreenConfiguration {
  return { ...configuration, pages: configuration.pages.map((page) => page.id === pageId ? { ...page, items } : page) };
}
