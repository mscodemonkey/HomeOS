import type { HomeScreenConfiguration, HomeScreenItem, HomeScreenPage } from "../core/services/adapter";

type FolderItem = Extract<HomeScreenItem, { type: "folder" }>;

export function folderMemberAppIds(page: HomeScreenPage): Set<string> {
  return new Set(page.items.flatMap((item) => item.type === "folder" ? item.appIds : []));
}

export function visiblePageItems(page: HomeScreenPage): HomeScreenItem[] {
  const memberIds = folderMemberAppIds(page);
  return page.items.filter((item) => item.type !== "app" || !memberIds.has(item.appId));
}

export function createFolder(configuration: HomeScreenConfiguration, pageId: string, id: string, name: string, appIds: string[]): HomeScreenConfiguration {
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  const trimmed = name.trim();
  const grouped = page ? folderMemberAppIds(page) : new Set<string>();
  const available = page?.items.filter((item): item is Extract<HomeScreenItem, { type: "app" }> => item.type === "app" && !configuration.dock.includes(item.id) && !grouped.has(item.appId)) ?? [];
  const selected = [...new Set(appIds)].filter((appId) => available.some((item) => item.appId === appId));
  const anchor = available.find((item) => item.appId === selected[0]);
  if (!page || !trimmed || !anchor || selected.length === 0 || page.items.some((item) => item.id === id)) return configuration;
  const folder: FolderItem = { id, type: "folder", name: trimmed, appIds: selected, position: { ...anchor.position } };
  return replacePage(configuration, { ...page, items: [...page.items, folder] });
}

export function renameFolder(configuration: HomeScreenConfiguration, pageId: string, folderId: string, name: string): HomeScreenConfiguration {
  const trimmed = name.trim();
  if (!trimmed) return configuration;
  return updateFolder(configuration, pageId, folderId, (folder) => ({ ...folder, name: trimmed }));
}

export function deleteFolder(configuration: HomeScreenConfiguration, pageId: string, folderId: string): HomeScreenConfiguration {
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  if (!page || !page.items.some((item) => item.id === folderId && item.type === "folder")) return configuration;
  return replacePage(configuration, { ...page, items: page.items.filter((item) => item.id !== folderId) });
}

export function addFolderMember(configuration: HomeScreenConfiguration, pageId: string, folderId: string, appId: string): HomeScreenConfiguration {
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  const appExists = page?.items.some((item) => item.type === "app" && item.appId === appId && !configuration.dock.includes(item.id));
  if (!page || !appExists) return configuration;
  const withoutOtherMembership = { ...page, items: page.items.map((item) => item.type === "folder" && item.id !== folderId ? { ...item, appIds: item.appIds.filter((candidate) => candidate !== appId) } : item) };
  return replacePage(configuration, withoutOtherMembership, folderId, (folder) => folder.appIds.includes(appId) ? folder : { ...folder, appIds: [...folder.appIds, appId] });
}

export function removeFolderMember(configuration: HomeScreenConfiguration, pageId: string, folderId: string, appId: string): HomeScreenConfiguration {
  return updateFolder(configuration, pageId, folderId, (folder) => ({ ...folder, appIds: folder.appIds.filter((candidate) => candidate !== appId) }));
}

export function reorderFolderMember(configuration: HomeScreenConfiguration, pageId: string, folderId: string, appId: string, direction: "up" | "down"): HomeScreenConfiguration {
  return updateFolder(configuration, pageId, folderId, (folder) => {
    const index = folder.appIds.indexOf(appId);
    const target = direction === "up" ? index - 1 : index + 1;
    if (index < 0 || target < 0 || target >= folder.appIds.length) return folder;
    const appIds = [...folder.appIds];
    [appIds[index], appIds[target]] = [appIds[target]!, appIds[index]!];
    return { ...folder, appIds };
  });
}

function updateFolder(configuration: HomeScreenConfiguration, pageId: string, folderId: string, update: (folder: FolderItem) => FolderItem): HomeScreenConfiguration {
  const page = configuration.pages.find((candidate) => candidate.id === pageId);
  if (!page || !page.items.some((item) => item.id === folderId && item.type === "folder")) return configuration;
  return replacePage(configuration, page, folderId, update);
}

function replacePage(configuration: HomeScreenConfiguration, page: HomeScreenPage, folderId?: string, update?: (folder: FolderItem) => FolderItem): HomeScreenConfiguration {
  const next = folderId && update ? { ...page, items: page.items.map((item) => item.id === folderId && item.type === "folder" ? update(item) : item) } : page;
  return { ...configuration, pages: configuration.pages.map((candidate) => candidate.id === next.id ? next : candidate) };
}
