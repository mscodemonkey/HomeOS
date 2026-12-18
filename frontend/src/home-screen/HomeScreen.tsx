import { createElement, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { appRegistry, type AppDefinition } from "../apps/registry";
import type { AppearanceConfiguration, ConfigurationEnvelope, HomeAssistantAdapter, HomeScreenConfiguration, HomeScreenItem } from "../core/services/adapter";
import { createLocalId } from "../core/ids/local-id";
import { addFolderMember, createFolder, deleteFolder, folderMemberAppIds, removeFolderMember, renameFolder, reorderFolderMember, visiblePageItems } from "./folder-management";
import { columnsForWidth, findProjectedOccupant, insertItemInProjectedOrder, moveItem, moveItemWithDisplacement, positionsOverlap, projectLayout, resolveRowStep, scaleLayoutColumns, type MoveDirection } from "./layout-engine";
import { CANONICAL_COLUMNS, createDefaultHomeScreen, LEGACY_CANONICAL_COLUMNS } from "./default-layout";
import { addPage, deletePage, moveItemBetweenPages, renamePage, reorderPage } from "./page-management";
import { addAppLauncher, removeAppLauncher, setDockMembership } from "./launcher-management";
import { getWidgetDefinition, WidgetErrorBoundary, widgetRegistry } from "../widgets/registry";
import { addWidget, configureWidget, removeWidget, resizeWidget } from "../widgets/widget-management";
import homeScreenStyles from "./home-screen.css?inline";

export function HomeScreen({ adapter, apps, onOpenApp }: { adapter: HomeAssistantAdapter; apps: AppDefinition[]; onOpenApp: (appId: string) => void }) {
  const [envelope, setEnvelope] = useState<ConfigurationEnvelope>();
  const [isAdmin, setIsAdmin] = useState(false);
  const [draft, setDraft] = useState<HomeScreenConfiguration>();
  const [baseline, setBaseline] = useState<HomeScreenConfiguration>();
  const [appearance, setAppearance] = useState<AppearanceConfiguration>();
  const [appearanceBaseline, setAppearanceBaseline] = useState<AppearanceConfiguration>();
  const [history, setHistory] = useState<Array<{ homeScreen: HomeScreenConfiguration; appearance: AppearanceConfiguration }>>([]);
  const [activePageId, setActivePageId] = useState("main");
  const [editing, setEditing] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [status, setStatus] = useState("Loading layout…");
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const [draggingId, setDraggingId] = useState<string>();
  const [pickupId, setPickupId] = useState<string>();
  const [dragDelta, setDragDelta] = useState({ x: 0, y: 0 });
  const [dragPreview, setDragPreview] = useState<DragPreview>();
  const [dragPreviewItems, setDragPreviewItems] = useState<HomeScreenItem[]>();
  const [newPageName, setNewPageName] = useState("");
  const [pageName, setPageName] = useState("");
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderApps, setNewFolderApps] = useState<string[]>([]);
  const [selectedFolderId, setSelectedFolderId] = useState<string>();
  const [folderName, setFolderName] = useState("");
  const [selectedWidgetId, setSelectedWidgetId] = useState<string>();
  const gridRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ itemId: string; pointerId: number; startX: number; startY: number; active: boolean } | undefined>(undefined);
  const dropRef = useRef<{ preview?: DragPreview; items?: HomeScreenItem[] }>({});
  const gestureRef = useRef<{ pointerId: number; startX: number; startY: number; timer: number } | undefined>(undefined);
  const suppressOpenRef = useRef(false);
  const pickupTimerRef = useRef<number | undefined>(undefined);

  const defaults = useMemo(() => createDefaultHomeScreen(apps), [apps]);

  useEffect(() => {
    Promise.all([adapter.getConfiguration(), adapter.getInfo()]).then(([configuration, info]) => {
      const profile = configuration.configuration.profiles[configuration.configuration.activeProfileId];
      const storedLayout = profile && profile.homeScreen.pages.some((page) => page.items.length > 0) ? profile.homeScreen : defaults;
      const layout = ensureSystemLaunchers(normalizeLayoutColumns(storedLayout));
      setEnvelope(configuration);
      setIsAdmin(info.isAdmin);
      setDraft(structuredClone(layout));
      setBaseline(structuredClone(layout));
      if (profile) {
        const resolvedAppearance = { ...profile.appearance, badgeApps: profile.appearance.badgeApps ?? {} };
        setAppearance(structuredClone(resolvedAppearance));
        setAppearanceBaseline(structuredClone(resolvedAppearance));
      }
      setActivePageId(layout.pages[0]?.id ?? "main");
      setPageName(layout.pages[0]?.name ?? "Home");
      setStatus(profile?.homeScreen.pages.some((page) => page.items.length > 0) ? "Layout loaded." : "Recommended layout ready to save.");
    }).catch((error: unknown) => setStatus(`Could not load layout: ${describeError(error)}`));
  }, [adapter, defaults]);

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (appearance) document.documentElement.dataset.homeosWallpaper = appearance.wallpaper;
  }, [appearance]);

  if (!draft || !appearance) return <p className="home-layout-status" role="status">{status}</p>;
  const activePage = draft.pages.find((page) => page.id === activePageId) ?? draft.pages[0]!;
  const columns = columnsForWidth(viewportWidth, appearance.iconSize);
  const dockIds = new Set(draft.dock);
  const previewSource = dragPreviewItems ?? activePage.items;
  const projectedPreviewItems = projectLayout(visiblePageItems({ ...activePage, items: previewSource }).filter((item) => !dockIds.has(item.id)), CANONICAL_COLUMNS, columns);
  const originalDraggedPosition = draggingId ? projectLayout(visiblePageItems(activePage).filter((item) => !dockIds.has(item.id)), CANONICAL_COLUMNS, columns).find((item) => item.id === draggingId)?.position : undefined;
  const pageItems = projectedPreviewItems.map((item) => item.id === draggingId && originalDraggedPosition ? { ...item, position: originalDraggedPosition } : item);
  const allItems = draft.pages.flatMap((page) => page.items);
  const dockItems = draft.dock.map((id) => allItems.find((item) => item.id === id)).filter((item): item is HomeScreenItem => Boolean(item));

  const updateLayout = (next: HomeScreenConfiguration) => {
    setHistory((current) => [...current.slice(-19), { homeScreen: structuredClone(draft), appearance: structuredClone(appearance) }]);
    setDraft(next);
  };
  const updateAppearance = (next: AppearanceConfiguration) => {
    setHistory((current) => [...current.slice(-19), { homeScreen: structuredClone(draft), appearance: structuredClone(appearance) }]);
    setAppearance(next);
  };

  const move = (itemId: string, direction: MoveDirection) => {
    const pages = draft.pages.map((page) => page.id === activePage.id ? { ...page, items: moveItem(page.items, itemId, direction, CANONICAL_COLUMNS) } : page);
    updateLayout({ ...draft, pages });
  };

  const showPickupFeedback = (itemId: string) => {
    if (pickupTimerRef.current !== undefined) window.clearTimeout(pickupTimerRef.current);
    setPickupId(itemId);
    pickupTimerRef.current = window.setTimeout(() => {
      setPickupId(undefined);
      pickupTimerRef.current = undefined;
    }, 700);
  };

  const armHomeGesture = (event: ReactPointerEvent<HTMLDivElement>, itemId?: string) => {
    if (editing || !isAdmin) return;
    const captureTarget = event.currentTarget;
    const timer = window.setTimeout(() => {
      suppressOpenRef.current = true;
      window.setTimeout(() => { suppressOpenRef.current = false; }, 750);
      setEditing(true);
      setCustomizing(false);
      setStatus("Editing home screen. Drag items to rearrange, then choose Done.");
      if (itemId) {
        dragRef.current = { itemId, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, active: true };
        captureTarget.setPointerCapture?.(event.pointerId);
        setDraggingId(itemId);
        setDragDelta({ x: 0, y: 0 });
        showPickupFeedback(itemId);
      }
      gestureRef.current = undefined;
    }, 550);
    gestureRef.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, timer };
  };

  const startDrag = (itemId: string, event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest(".launcher-moves,.launcher-actions,.move-page-select,.widget-edit")) return;
    if (!editing) {
      armHomeGesture(event, itemId);
      return;
    }
    dragRef.current = { itemId, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, active: false };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDraggingId(itemId);
    setDragDelta({ x: 0, y: 0 });
    showPickupFeedback(itemId);
  };

  const continueDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.active && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 8) return;
    drag.active = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDraggingId(drag.itemId);
    setDragDelta({ x: event.clientX - drag.startX, y: event.clientY - drag.startY });
    const dockBounds = dockRef.current?.getBoundingClientRect();
    if (dockBounds && pointInside(event.clientX, event.clientY, dockBounds)) {
      const withoutDragged = draft.dock.filter((id) => id !== drag.itemId);
      if (!draft.dock.includes(drag.itemId) && withoutDragged.length >= 6) {
        setDragPreview(undefined);
        setDragPreviewItems(undefined);
        dropRef.current = {};
        event.preventDefault();
        return;
      }
      const itemWidth = dockBounds.width / Math.max(1, withoutDragged.length + 1);
      const index = Math.max(0, Math.min(withoutDragged.length, Math.floor((event.clientX - dockBounds.left) / itemWidth)));
      const preview: DragPreview = { destination: "dock", index };
      setDragPreview(preview);
      setDragPreviewItems(undefined);
      dropRef.current = { preview };
      event.preventDefault();
      return;
    }
    if (gridRef.current) {
      const draggedItem = activePage.items.find((item) => item.id === drag.itemId);
      const target = draggedItem ? measuredGridDrop(event.clientX, event.clientY, gridRef.current, columns, draggedItem.position.width, draggedItem.position.height) : undefined;
      if (target) {
        const movableItems = activePage.items.filter((item) => !dockIds.has(item.id) || item.id === drag.itemId);
        const visibleTarget = { x: target.displayX, y: target.y, width: target.width, height: target.height };
        const storedOccupant = findProjectedOccupant(movableItems, drag.itemId, visibleTarget, CANONICAL_COLUMNS, columns);
        const canonicalX = storedOccupant?.position.x ?? target.canonicalX;
        const canonicalY = storedOccupant?.position.y ?? target.y;
        const desired = { ...draggedItem!.position, x: canonicalX, y: canonicalY };
        const invalidCollision = movableItems.some((item) => item.id !== drag.itemId && positionsOverlap(item.position, desired) && (item.position.width !== desired.width || item.position.height !== desired.height));
        if (invalidCollision) {
          setDragPreview(undefined);
          setDragPreviewItems(undefined);
          dropRef.current = {};
          event.preventDefault();
          return;
        }
        const movedItems = storedOccupant
          ? insertItemInProjectedOrder(movableItems, drag.itemId, target.displayX, target.y, CANONICAL_COLUMNS, columns)
          : moveItemWithDisplacement(movableItems, drag.itemId, canonicalX, canonicalY, CANONICAL_COLUMNS);
        const movedById = new Map(movedItems.map((item) => [item.id, item]));
        const items = activePage.items.map((item) => movedById.get(item.id) ?? item);
        const preview: DragPreview = target;
        setDragPreview(preview);
        setDragPreviewItems(items);
        dropRef.current = { preview, items };
      }
    }
    event.preventDefault();
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = undefined;
    setDraggingId(undefined);
    setDragDelta({ x: 0, y: 0 });
    const drop = dropRef.current;
    dropRef.current = {};
    setDragPreview(undefined);
    setDragPreviewItems(undefined);
    if (!drag?.active || drag.pointerId !== event.pointerId || !drop.preview) return;
    if (drop.preview.destination === "dock") {
      const withoutDragged = draft.dock.filter((id) => id !== drag.itemId);
      if (!draft.dock.includes(drag.itemId) && withoutDragged.length >= 6) return;
      withoutDragged.splice(drop.preview.index, 0, drag.itemId);
      updateLayout({ ...draft, dock: withoutDragged });
    } else if (drop.items) {
      const pages = draft.pages.map((page) => page.id === activePage.id ? { ...page, items: drop.items! } : page);
      updateLayout({ ...draft, dock: draft.dock.filter((id) => id !== drag.itemId), pages });
    }
    setStatus("Layout changed. Choose Done to keep it.");
  };

  const save = async () => {
    if (!envelope || !isAdmin) return;
    setStatus("Saving layout…");
    const profileId = envelope.configuration.activeProfileId;
    const profile = envelope.configuration.profiles[profileId];
    if (!profile) return;
    try {
      const latest = await adapter.getConfiguration();
      const latestProfile = latest.configuration.profiles[profileId];
      if (!latestProfile) throw new Error("Active profile no longer exists");
      const configuration = { ...latest.configuration, profiles: { ...latest.configuration.profiles, [profileId]: { ...latestProfile, homeScreen: draft, appearance } } };
      const saved = await adapter.saveConfiguration(latest.revision, configuration);
      setEnvelope(saved);
      setBaseline(structuredClone(draft));
      setAppearanceBaseline(structuredClone(appearance));
      setHistory([]);
      setEditing(false);
      setCustomizing(false);
      setStatus(`Layout saved at revision ${saved.revision}.`);
    } catch (error) {
      setStatus(`Layout save failed: ${describeError(error)}`);
    }
  };

  const cancel = () => {
    if (baseline) setDraft(structuredClone(baseline));
    if (appearanceBaseline) setAppearance(structuredClone(appearanceBaseline));
    setHistory([]);
    setEditing(false);
    setCustomizing(false);
    setStatus("Layout changes cancelled.");
  };

  const undo = () => {
    const previous = history.at(-1);
    if (!previous) return;
    setDraft(previous.homeScreen);
    setAppearance(previous.appearance);
    setHistory((current) => current.slice(0, -1));
  };

  const selectPage = (pageId: string) => {
    const page = draft.pages.find((candidate) => candidate.id === pageId);
    setActivePageId(pageId);
    setPageName(page?.name ?? "");
  };

  const startHomeGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest(".home-launcher,.home-widget")) return;
    armHomeGesture(event);
  };

  const finishHomeGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    window.clearTimeout(gesture.timer);
    gestureRef.current = undefined;
    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    suppressOpenRef.current = true;
    window.setTimeout(() => { suppressOpenRef.current = false; }, 0);
    const index = draft.pages.findIndex((page) => page.id === activePage.id);
    const target = draft.pages[index + (deltaX < 0 ? 1 : -1)];
    if (target) selectPage(target.id);
  };

  const createPage = () => {
    const name = newPageName.trim();
    if (!name) return;
    const id = createLocalId("page");
    updateLayout(addPage(draft, id, name));
    setActivePageId(id);
    setPageName(name);
    setNewPageName("");
  };

  const removePage = () => {
    const next = deletePage(draft, activePage.id, CANONICAL_COLUMNS);
    if (next === draft) return;
    updateLayout(next);
    setActivePageId(next.pages[0]!.id);
    setPageName(next.pages[0]!.name);
  };

  const moveToPage = (itemId: string, targetPageId: string) => {
    updateLayout(moveItemBetweenPages(draft, itemId, activePage.id, targetPageId, CANONICAL_COLUMNS));
    setStatus("Launcher moved. Save to keep it.");
  };

  const selectedFolder = activePage.items.find((item): item is Extract<HomeScreenItem, { type: "folder" }> => item.id === selectedFolderId && item.type === "folder");
  const groupedAppIds = folderMemberAppIds(activePage);
  const folderCandidates = activePage.items.filter((item): item is Extract<HomeScreenItem, { type: "app" }> => item.type === "app" && !dockIds.has(item.id) && !groupedAppIds.has(item.appId));

  const makeFolder = () => {
    const id = createLocalId("folder");
    const next = createFolder(draft, activePage.id, id, newFolderName, newFolderApps);
    if (next === draft) return;
    updateLayout(next);
    setSelectedFolderId(id);
    setFolderName(newFolderName.trim());
    setNewFolderName("");
    setNewFolderApps([]);
  };
  const selectedWidget = activePage.items.find((item): item is Extract<HomeScreenItem, { type: "widget" }> => item.id === selectedWidgetId && item.type === "widget");
  const addWidgetInstance = (widgetType: string) => {
    const definition = getWidgetDefinition(widgetType);
    if (!definition) return;
    const id = createLocalId("widget");
    updateLayout(addWidget(draft, activePage.id, id, definition, CANONICAL_COLUMNS));
    setSelectedWidgetId(id);
  };
  const configuredAppIds = new Set(draft.pages.flatMap((page) => page.items.filter((item): item is Extract<HomeScreenItem, { type: "app" }> => item.type === "app").map((item) => item.appId)));
  const addLauncher = (appId: string) => updateLayout(addAppLauncher(draft, activePage.id, createLocalId("app"), appId, CANONICAL_COLUMNS));
  const removeLauncher = (itemId: string) => updateLayout(removeAppLauncher(draft, itemId));
  const toggleDock = (itemId: string) => updateLayout(setDockMembership(draft, itemId, !draft.dock.includes(itemId)));
  const openLauncher = (appId: string) => {
    if (suppressOpenRef.current) {
      suppressOpenRef.current = false;
      return;
    }
    onOpenApp(appId);
  };

  return (
    <section className={`home-layout ${editing ? "editing" : ""} ${customizing ? "customizing" : ""}`} style={{ "--drag-x": `${dragDelta.x}px`, "--drag-y": `${dragDelta.y}px` } as CSSProperties} data-icon-size={appearance.iconSize} data-show-labels={appearance.showLabels} aria-labelledby="home-layout-title">
      <style data-homeos-styles="home-screen">{homeScreenStyles}</style>
      <div className="section-heading"><div><p className="eyebrow">Home screen</p><h2 id="home-layout-title">{activePage.name}</h2></div>{!editing && <button type="button" className="edit-layout" onClick={() => { setEditing(true); setCustomizing(false); setStatus("Editing home screen. Drag items to rearrange, then choose Done."); }} disabled={!isAdmin}>Edit</button>}</div>
      <p className="home-layout-status" role="status">{status}{!isAdmin ? " Read-only for non-admin users." : ""}</p>
      {editing && <div className="launcher-edit-bar" aria-label="Home screen editing controls"><button type="button" className="customize-layout" aria-label="Customize Home Screen" aria-pressed={customizing} onClick={() => setCustomizing((current) => !current)}>＋</button>{history.length > 0 && <button type="button" className="undo-layout" aria-label="Undo last home screen change" onClick={undo}>↶</button>}<button type="button" className="done-layout" aria-label="Done editing" onClick={() => void save()}>✓</button></div>}
      {editing && customizing && <div className="edit-details">
      <div className="page-tabs" role="tablist" aria-label="Home screen pages">{draft.pages.map((page) => <button type="button" role="tab" aria-selected={page.id === activePage.id} key={page.id} onClick={() => selectPage(page.id)}>{page.name}</button>)}</div>
      <div className="edit-toolbar" aria-label="Advanced layout editing controls"><button type="button" onClick={undo} disabled={history.length === 0}>Undo</button><button type="button" onClick={() => updateLayout(defaults)}>Restore defaults</button><button type="button" onClick={cancel}>Cancel</button></div>
      <section className="appearance-editor" aria-label="Home screen appearance"><div><p className="eyebrow">Appearance</p><h3>Home screen style</h3></div><label>Wallpaper<select value={appearance.wallpaper} onChange={(event) => updateAppearance({ ...appearance, wallpaper: event.target.value })}><option value="default-blue">Blue</option><option value="aurora">Aurora</option><option value="sunset">Sunset</option><option value="midnight">Midnight</option></select></label><label>Icon size<select value={appearance.iconSize} onChange={(event) => updateAppearance({ ...appearance, iconSize: event.target.value as AppearanceConfiguration["iconSize"] })}><option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option></select></label><label><input type="checkbox" checked={appearance.showLabels} onChange={(event) => updateAppearance({ ...appearance, showLabels: event.target.checked })} />Show labels</label><label><input type="checkbox" checked={appearance.badgesEnabled} onChange={(event) => updateAppearance({ ...appearance, badgesEnabled: event.target.checked })} />Show badges</label><div className="badge-apps">{appRegistry.map((app) => <label key={app.id}><input type="checkbox" checked={appearance.badgeApps[app.id] !== false} disabled={!appearance.badgesEnabled} onChange={(event) => updateAppearance({ ...appearance, badgeApps: { ...appearance.badgeApps, [app.id]: event.target.checked } })} />{app.name} badges</label>)}</div></section>
      {editing && <div className="page-editor" aria-label="Page editing controls"><label>Page name<input aria-label="Current page name" value={pageName} maxLength={80} onChange={(event) => setPageName(event.target.value)} /></label><button type="button" onClick={() => updateLayout(renamePage(draft, activePage.id, pageName))} disabled={!pageName.trim() || pageName.trim() === activePage.name}>Rename</button><button type="button" onClick={() => updateLayout(reorderPage(draft, activePage.id, "left"))} disabled={draft.pages[0]?.id === activePage.id}>Move page left</button><button type="button" onClick={() => updateLayout(reorderPage(draft, activePage.id, "right"))} disabled={draft.pages.at(-1)?.id === activePage.id}>Move page right</button><button type="button" onClick={removePage} disabled={draft.pages.length === 1}>Delete page</button><label>New page<input aria-label="New page name" value={newPageName} maxLength={80} onChange={(event) => setNewPageName(event.target.value)} /></label><button type="button" onClick={createPage} disabled={!newPageName.trim() || draft.pages.length >= 20}>Add page</button></div>}
      {editing && <section className="launcher-gallery" aria-label="App launcher gallery"><div><p className="eyebrow">Apps</p><h3>Add launchers</h3></div><div>{appRegistry.map((app) => <button type="button" key={app.id} disabled={configuredAppIds.has(app.id)} onClick={() => addLauncher(app.id)}><AppIcon app={app} /><span>{app.name}</span><small>{configuredAppIds.has(app.id) ? "Already added" : app.description}</small></button>)}</div></section>}
      {editing && <section className="folder-editor" aria-label="Folder editing controls"><div><p className="eyebrow">Folders</p><h3>Group app launchers</h3></div><label>New folder name<input aria-label="New folder name" value={newFolderName} maxLength={80} onChange={(event) => setNewFolderName(event.target.value)} /></label><div className="folder-candidates">{folderCandidates.map((item) => { const app = appRegistry.find((candidate) => candidate.id === item.appId); return app && <label key={item.id}><input type="checkbox" checked={newFolderApps.includes(item.appId)} onChange={() => setNewFolderApps((current) => current.includes(item.appId) ? current.filter((id) => id !== item.appId) : [...current, item.appId])} />{app.name}</label>; })}</div><button type="button" onClick={makeFolder} disabled={!newFolderName.trim() || newFolderApps.length === 0}>Add folder</button>{selectedFolder && <FolderEditor folder={selectedFolder} apps={appRegistry} pageItems={activePage.items} name={folderName || selectedFolder.name} onNameChange={setFolderName} onUpdate={(next) => updateLayout(next)} configuration={draft} pageId={activePage.id} onDelete={() => { updateLayout(deleteFolder(draft, activePage.id, selectedFolder.id)); setSelectedFolderId(undefined); setFolderName(""); }} />}</section>}
      <section className="widget-gallery" aria-label="Widget gallery"><div><p className="eyebrow">Widgets</p><h3>Add a widget</h3></div><div className="widget-gallery-grid">{widgetRegistry.map((definition) => <button type="button" key={definition.id} onClick={() => addWidgetInstance(definition.id)}><span aria-hidden="true">{definition.icon}</span><strong>{definition.name}</strong><small>{definition.description}</small></button>)}</div>{selectedWidget && <WidgetEditor item={selectedWidget} adapter={adapter} configuration={draft} pageId={activePage.id} onUpdate={updateLayout} onDelete={() => { updateLayout(removeWidget(draft, activePage.id, selectedWidget.id)); setSelectedWidgetId(undefined); }} />}</section>
      </div>}
      <div ref={gridRef} className={`home-grid ${draggingId ? "is-dragging" : ""}`} style={{ "--home-columns": columns } as CSSProperties} onPointerDown={startHomeGesture} onPointerUp={finishHomeGesture} onPointerCancel={finishHomeGesture}>
        {dragPreview?.destination === "grid" && <div className="grid-drop-preview" aria-hidden="true" style={{ gridColumn: `${dragPreview.displayX + 1} / span ${dragPreview.width}`, gridRow: `${dragPreview.y + 1} / span ${dragPreview.height}`, "--item-width": dragPreview.width, "--item-height": dragPreview.height } as CSSProperties} />}
        {pageItems.map((item) => item.type === "folder" ? <FolderLauncher key={item.id} item={item} apps={appRegistry} editing={editing} dragging={draggingId === item.id} onOpenApp={openLauncher} onSelect={() => { setSelectedFolderId(item.id); setFolderName(item.name); }} onMove={move} onPointerDown={startDrag} onPointerMove={continueDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} /> : item.type === "widget" ? <WidgetLauncher key={item.id} item={item} adapter={adapter} editing={editing} dragging={draggingId === item.id} onSelect={() => setSelectedWidgetId(item.id)} onMove={move} onPointerDown={startDrag} onPointerMove={continueDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} /> : <Launcher key={item.id} item={item} apps={appRegistry} editing={editing} dragging={draggingId === item.id} pickup={pickupId === item.id} pages={draft.pages.filter((page) => page.id !== activePage.id)} docked={draft.dock.includes(item.id)} badge={appearance.badgesEnabled && appearance.badgeApps[item.appId] !== false ? badgeForApp(item.appId, adapter) : undefined} onOpenApp={openLauncher} onMove={move} onMoveToPage={moveToPage} onRemove={removeLauncher} onToggleDock={toggleDock} onPointerDown={startDrag} onPointerMove={continueDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} />)}
      </div>
      {draft.pages.length > 1 && !editing && <div className="page-dots" role="tablist" aria-label="Home screen pages">{draft.pages.map((page) => <button type="button" role="tab" aria-label={`Open ${page.name} page`} aria-selected={page.id === activePage.id} key={page.id} onClick={() => selectPage(page.id)} />)}</div>}
      {!editing && selectedFolder && <div className="folder-contents" aria-label={`${selectedFolder.name} folder`}><div className="section-heading"><h3>{selectedFolder.name}</h3><button type="button" onClick={() => setSelectedFolderId(undefined)}>Close folder</button></div><div className="folder-apps">{selectedFolder.appIds.map((appId) => { const app = apps.find((candidate) => candidate.id === appId); return app && <button type="button" key={appId} onClick={() => onOpenApp(app.id)} aria-label={`${app.name}: ${app.description}`}><AppIcon app={app} /><span>{app.name}</span></button>; })}</div></div>}
      {(dockItems.length > 0 || editing) && <div ref={dockRef} className={`home-dock ${dragPreview?.destination === "dock" ? "accepting-drop" : ""}`} aria-label="Dock">{dockPresentation(dockItems, dragPreview).map((entry, index) => entry === null ? <div className="dock-drop-preview" aria-hidden="true" key={`dock-preview-${index}`} /> : <Launcher key={entry.id} item={entry} apps={appRegistry} editing={editing} dragging={draggingId === entry.id} pickup={pickupId === entry.id} docked badge={entry.type === "app" && appearance.badgesEnabled && appearance.badgeApps[entry.appId] !== false ? badgeForApp(entry.appId, adapter) : undefined} onOpenApp={openLauncher} onMove={move} onRemove={removeLauncher} onToggleDock={toggleDock} onPointerDown={startDrag} onPointerMove={continueDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} dock />)}</div>}
    </section>
  );
}

function WidgetLauncher({ item, adapter, editing, dragging, onSelect, onMove, onPointerDown, onPointerMove, onPointerUp, onPointerCancel }: { item: Extract<HomeScreenItem, { type: "widget" }>; adapter: HomeAssistantAdapter; editing: boolean; dragging: boolean; onSelect: () => void; onMove: (itemId: string, direction: MoveDirection) => void; onPointerDown: (itemId: string, event: ReactPointerEvent<HTMLDivElement>) => void; onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => void }) {
  const definition = getWidgetDefinition(item.widgetType);
  if (!definition) return <div className="home-widget widget-error" style={gridStyle(item)} role="alert">Unknown widget: {item.widgetType}{editing && <button type="button" className="widget-edit" onClick={onSelect}>Manage unavailable widget</button>}</div>;
  const Widget = definition.component;
  return <div className={`home-widget ${dragging ? "dragging" : ""}`} style={gridStyle(item)} onPointerDown={(event) => onPointerDown(item.id, event)} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}><WidgetErrorBoundary name={definition.name}><Widget configuration={item.configuration} adapter={adapter} interactive={!editing} /></WidgetErrorBoundary>{editing && <><button type="button" className="widget-edit" onClick={onSelect}>Configure {definition.name}</button><div className="launcher-moves" aria-label={`Move ${definition.name} widget`}><button type="button" aria-label={`Move ${definition.name} widget left`} onClick={() => onMove(item.id, "left")}>←</button><button type="button" aria-label={`Move ${definition.name} widget up`} onClick={() => onMove(item.id, "up")}>↑</button><button type="button" aria-label={`Move ${definition.name} widget down`} onClick={() => onMove(item.id, "down")}>↓</button><button type="button" aria-label={`Move ${definition.name} widget right`} onClick={() => onMove(item.id, "right")}>→</button></div></>}</div>;
}

function WidgetEditor({ item, adapter, configuration, pageId, onUpdate, onDelete }: { item: Extract<HomeScreenItem, { type: "widget" }>; adapter: HomeAssistantAdapter; configuration: HomeScreenConfiguration; pageId: string; onUpdate: (configuration: HomeScreenConfiguration) => void; onDelete: () => void }) {
  const definition = getWidgetDefinition(item.widgetType);
  if (!definition) return <div className="selected-widget-editor" role="alert">This widget type is unavailable.<button type="button" onClick={onDelete}>Remove widget</button></div>;
  const entities = definition.supportsEntity ? adapter.getStates().filter(definition.supportsEntity).sort((left, right) => entityName(left).localeCompare(entityName(right))) : [];
  return <div className="selected-widget-editor"><h4>Configure {definition.name}</h4>{definition.id === "clock" && <><label><input type="checkbox" checked={item.configuration.showSeconds === true} onChange={(event) => onUpdate(configureWidget(configuration, pageId, item.id, { ...item.configuration, showSeconds: event.target.checked }, definition))} />Show seconds</label><label><input type="checkbox" checked={item.configuration.hour12 !== false} onChange={(event) => onUpdate(configureWidget(configuration, pageId, item.id, { ...item.configuration, hour12: event.target.checked }, definition))} />Use 12-hour time</label></>}{definition.supportsEntity && <><label>Entity<select aria-label={`${definition.name} entity`} value={typeof item.configuration.entityId === "string" ? item.configuration.entityId : ""} onChange={(event) => onUpdate(configureWidget(configuration, pageId, item.id, { ...item.configuration, entityId: event.target.value }, definition))}><option value="" disabled>Choose an entity…</option>{entities.map((entity) => <option value={entity.entity_id} key={entity.entity_id}>{entityName(entity)}</option>)}</select></label><label>Custom name<input aria-label={`${definition.name} custom name`} maxLength={80} value={typeof item.configuration.name === "string" ? item.configuration.name : ""} onChange={(event) => onUpdate(configureWidget(configuration, pageId, item.id, { ...item.configuration, name: event.target.value }, definition))} /></label>{entities.length === 0 && <p role="status">No compatible entities are available.</p>}</>}<div className="widget-sizes" aria-label={`${definition.name} widget sizes`}>{definition.supportedSizes.map((size) => <button type="button" key={`${size.width}x${size.height}`} aria-pressed={item.position.width === size.width && item.position.height === size.height} onClick={() => onUpdate(resizeWidget(configuration, pageId, item.id, size.width, size.height, definition, CANONICAL_COLUMNS))}>{size.width} × {size.height}</button>)}</div><button type="button" onClick={onDelete}>Remove widget</button></div>;
}

function entityName(entity: { entity_id: string; attributes: Record<string, unknown> }): string {
  return typeof entity.attributes.friendly_name === "string" ? entity.attributes.friendly_name : entity.entity_id;
}

function FolderLauncher({ item, apps, editing, dragging, onOpenApp, onSelect, onMove, onPointerDown, onPointerMove, onPointerUp, onPointerCancel }: { item: Extract<HomeScreenItem, { type: "folder" }>; apps: AppDefinition[]; editing: boolean; dragging: boolean; onOpenApp: (appId: string) => void; onSelect: () => void; onMove: (itemId: string, direction: MoveDirection) => void; onPointerDown: (itemId: string, event: ReactPointerEvent<HTMLDivElement>) => void; onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => void }) {
  const members = item.appIds.map((id) => apps.find((app) => app.id === id)).filter((app): app is AppDefinition => Boolean(app));
  return <div className={`home-launcher folder-launcher ${dragging ? "dragging" : ""}`} style={gridStyle(item)} onPointerDown={(event) => onPointerDown(item.id, event)} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}><button type="button" className="launcher-button" onClick={() => editing ? onSelect() : members.length === 1 ? onOpenApp(members[0]!.id) : onSelect()} aria-label={`${item.name} folder, ${members.length} apps`}><span className="folder-icon" aria-hidden="true">{members.slice(0, 4).map((app) => <span key={app.id}>{app.icon.startsWith("mdi:") ? createElement("ha-icon", { icon: app.icon }) : app.icon}</span>)}</span><span className="launcher-name">{item.name}</span></button>{editing && <div className="launcher-moves" aria-label={`Move ${item.name}`}><button type="button" aria-label={`Move ${item.name} left`} onClick={() => onMove(item.id, "left")}>←</button><button type="button" aria-label={`Move ${item.name} up`} onClick={() => onMove(item.id, "up")}>↑</button><button type="button" aria-label={`Move ${item.name} down`} onClick={() => onMove(item.id, "down")}>↓</button><button type="button" aria-label={`Move ${item.name} right`} onClick={() => onMove(item.id, "right")}>→</button></div>}</div>;
}

function FolderEditor({ folder, apps, pageItems, name, configuration, pageId, onNameChange, onUpdate, onDelete }: { folder: Extract<HomeScreenItem, { type: "folder" }>; apps: AppDefinition[]; pageItems: HomeScreenItem[]; name: string; configuration: HomeScreenConfiguration; pageId: string; onNameChange: (name: string) => void; onUpdate: (configuration: HomeScreenConfiguration) => void; onDelete: () => void }) {
  const available = pageItems.filter((item): item is Extract<HomeScreenItem, { type: "app" }> => item.type === "app" && !folder.appIds.includes(item.appId) && !configuration.dock.includes(item.id));
  return <div className="selected-folder-editor"><h4>Edit {folder.name}</h4><label>Folder name<input aria-label={`Name for ${folder.name} folder`} value={name} maxLength={80} onChange={(event) => onNameChange(event.target.value)} /></label><button type="button" onClick={() => onUpdate(renameFolder(configuration, pageId, folder.id, name))} disabled={!name.trim() || name.trim() === folder.name}>Rename folder</button><button type="button" onClick={onDelete}>Delete folder</button><ol>{folder.appIds.map((appId, index) => { const app = apps.find((candidate) => candidate.id === appId); return <li key={appId}><span>{app?.name ?? appId}</span><button type="button" aria-label={`Move ${app?.name ?? appId} up in ${folder.name}`} disabled={index === 0} onClick={() => onUpdate(reorderFolderMember(configuration, pageId, folder.id, appId, "up"))}>↑</button><button type="button" aria-label={`Move ${app?.name ?? appId} down in ${folder.name}`} disabled={index === folder.appIds.length - 1} onClick={() => onUpdate(reorderFolderMember(configuration, pageId, folder.id, appId, "down"))}>↓</button><button type="button" aria-label={`Remove ${app?.name ?? appId} from ${folder.name}`} onClick={() => onUpdate(removeFolderMember(configuration, pageId, folder.id, appId))}>Remove</button></li>; })}</ol>{available.length > 0 && <label>Add app<select aria-label={`Add app to ${folder.name}`} defaultValue="" onChange={(event) => { if (event.target.value) onUpdate(addFolderMember(configuration, pageId, folder.id, event.target.value)); event.target.value = ""; }}><option value="" disabled>Choose app…</option>{available.map((item) => { const app = apps.find((candidate) => candidate.id === item.appId); return app && <option key={item.id} value={item.appId}>{app.name}</option>; })}</select></label>}</div>;
}

type DragPreview =
  | { destination: "grid"; displayX: number; canonicalX: number; y: number; width: number; height: number }
  | { destination: "dock"; index: number };

function measuredGridDrop(clientX: number, clientY: number, grid: HTMLElement, columns: number, requestedWidth: number, height: number): Extract<DragPreview, { destination: "grid" }> | undefined {
  const bounds = grid.getBoundingClientRect();
  const styles = window.getComputedStyle(grid);
  let tracks = styles.gridTemplateColumns.split(/\s+/).map(Number.parseFloat).filter(Number.isFinite);
  const columnGap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
  const rowGap = Number.parseFloat(styles.rowGap || styles.gap || "0") || 0;
  const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
  const paddingRight = Number.parseFloat(styles.paddingRight) || 0;
  if (tracks.length !== columns) tracks = Array.from({ length: columns }, () => Math.max(1, (bounds.width - paddingLeft - paddingRight - columnGap * Math.max(0, columns - 1)) / columns));
  const trackWidth = tracks[0] ?? 1;
  const trackTotal = tracks.reduce((sum, value) => sum + value, 0) + columnGap * Math.max(0, columns - 1);
  const contentWidth = Math.max(0, bounds.width - paddingLeft - paddingRight);
  const startX = bounds.left + paddingLeft + Math.max(0, (contentWidth - trackTotal) / 2);
  const width = Math.min(requestedWidth, columns);
  const maxDisplayX = Math.max(0, columns - width);
  const rawColumn = Math.round((clientX - startX - trackWidth / 2) / Math.max(1, trackWidth + columnGap));
  const displayX = Math.max(0, Math.min(maxDisplayX, rawColumn));
  const measuredRowHeight = grid.querySelector<HTMLElement>(".home-launcher,.home-widget")?.getBoundingClientRect().height ?? 0;
  const configuredRowHeight = Number.parseFloat(styles.getPropertyValue("--home-row-height"));
  const rowStep = resolveRowStep(configuredRowHeight, measuredRowHeight, rowGap);
  if (clientX < bounds.left || clientX > bounds.right || clientY < bounds.top - rowStep / 2 || clientY > bounds.bottom + rowStep * 3) return undefined;
  const y = Math.max(0, Math.round((clientY - bounds.top - Math.max(configuredRowHeight, measuredRowHeight) / 2) / rowStep));
  const maxCanonicalX = Math.max(0, CANONICAL_COLUMNS - requestedWidth);
  const canonicalX = maxDisplayX === 0 ? 0 : Math.round((displayX / maxDisplayX) * maxCanonicalX);
  return { destination: "grid", displayX, canonicalX, y, width, height };
}

function pointInside(x: number, y: number, bounds: DOMRect): boolean {
  return x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;
}

function normalizeLayoutColumns(configuration: HomeScreenConfiguration): HomeScreenConfiguration {
  const sourceColumns = configuration.columns ?? LEGACY_CANONICAL_COLUMNS;
  if (sourceColumns === CANONICAL_COLUMNS) return configuration;
  return {
    ...configuration,
    columns: CANONICAL_COLUMNS,
    pages: configuration.pages.map((page) => ({ ...page, items: scaleLayoutColumns(page.items, sourceColumns, CANONICAL_COLUMNS) })),
  };
}

function dockPresentation(items: HomeScreenItem[], preview: DragPreview | undefined): Array<HomeScreenItem | null> {
  if (preview?.destination !== "dock") return items;
  const result: Array<HomeScreenItem | null> = [...items];
  result.splice(Math.min(preview.index, result.length), 0, null);
  return result;
}

function Launcher({ item, apps, editing, dragging = false, pickup = false, pages = [], docked = false, badge, onOpenApp, onMove, onMoveToPage, onRemove, onToggleDock, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, dock = false }: { item: HomeScreenItem; apps: AppDefinition[]; editing: boolean; dragging?: boolean; pickup?: boolean; pages?: { id: string; name: string }[]; docked?: boolean; badge?: number | undefined; onOpenApp: (appId: string) => void; onMove: (itemId: string, direction: MoveDirection) => void; onMoveToPage?: (itemId: string, pageId: string) => void; onRemove?: (itemId: string) => void; onToggleDock?: (itemId: string) => void; onPointerDown?: (itemId: string, event: ReactPointerEvent<HTMLDivElement>) => void; onPointerMove?: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerUp?: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerCancel?: (event: ReactPointerEvent<HTMLDivElement>) => void; dock?: boolean }) {
  if (item.type !== "app") return <div className="home-placeholder" style={dock ? undefined : gridStyle(item)}>{item.type === "folder" ? item.name : item.widgetType}</div>;
  const app = apps.find((candidate) => candidate.id === item.appId);
  if (!app) return null;
  return <div className={`home-launcher ${dock ? "dock-launcher" : ""} ${dragging ? "dragging" : ""} ${pickup ? "pickup-feedback" : ""}`} style={dock ? undefined : gridStyle(item)} onPointerDown={(event) => onPointerDown?.(item.id, event)} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}><button type="button" className="launcher-button" onClick={() => !editing && onOpenApp(app.id)} aria-label={`${app.name}: ${app.description}${badge ? `, ${badge}` : ""}`} aria-describedby={editing && !dock ? `${item.id}-drag-help` : undefined}><span className="app-icon-wrap"><AppIcon app={app} />{Boolean(badge) && <span className="app-badge" aria-hidden="true">{badge}</span>}</span><span className="launcher-name">{app.name}</span></button>{editing && <><span className="sr-only" id={`${item.id}-drag-help`}>Drag to reposition, or use the directional move buttons.</span>{!dock && <div className="launcher-moves" aria-label={`Move ${app.name}`}><button type="button" aria-label={`Move ${app.name} left`} onClick={() => onMove(item.id, "left")}>←</button><button type="button" aria-label={`Move ${app.name} up`} onClick={() => onMove(item.id, "up")}>↑</button><button type="button" aria-label={`Move ${app.name} down`} onClick={() => onMove(item.id, "down")}>↓</button><button type="button" aria-label={`Move ${app.name} right`} onClick={() => onMove(item.id, "right")}>→</button></div>}<div className="launcher-actions"><button type="button" onClick={() => onToggleDock?.(item.id)}>{docked ? "Remove from dock" : "Add to dock"}</button><button type="button" onClick={() => onRemove?.(item.id)}>Remove {app.name}</button></div>{!dock && pages.length > 0 && <select className="move-page-select" aria-label={`Move ${app.name} to page`} defaultValue="" onChange={(event) => { if (event.target.value) onMoveToPage?.(item.id, event.target.value); }}><option value="" disabled>Move to page…</option>{pages.map((page) => <option key={page.id} value={page.id}>{page.name}</option>)}</select>}</>}</div>;
}

function AppIcon({ app }: { app: AppDefinition }) { const theme = app.iconTheme; const style = { "--pickup-ring": theme?.gradientEnd ?? "var(--accent)", ...(theme ? { "--app-icon-start": theme.gradientStart, "--app-icon-end": theme.gradientEnd, "--app-icon-foreground": theme.foreground, "--app-icon-shadow": theme.shadow ?? "#00142a55", "--app-glyph-shadow": theme.glyphShadow ?? "transparent" } : {}) } as CSSProperties; return <span className="app-icon" style={style} aria-hidden="true">{app.icon.startsWith("mdi:") ? createElement("ha-icon", { icon: app.icon }) : app.icon}</span>; }

function badgeForApp(appId: string, adapter: HomeAssistantAdapter): number | undefined {
  const active = adapter.getStates().filter((entity) => {
    const domain = entity.entity_id.split(".")[0];
    if (appId === "lights") return domain === "light" && entity.state === "on";
    if (appId === "access") return domain === "lock" && entity.state === "unlocked";
    if (appId === "climate") return domain === "climate" && !["off", "unavailable", "unknown"].includes(entity.state);
    if (appId === "security") return domain === "alarm_control_panel" && !["disarmed", "unavailable", "unknown"].includes(entity.state);
    if (appId === "automations") return domain === "automation" && entity.state === "on";
    return false;
  }).length;
  return active || undefined;
}

function ensureSystemLaunchers(configuration: HomeScreenConfiguration): HomeScreenConfiguration {
  let next = structuredClone(configuration);
  for (const appId of ["devices", "settings"]) {
    const exists = next.pages.some((page) => page.items.some((item) => item.type === "app" && item.appId === appId));
    if (!exists) next = addAppLauncher(next, next.pages[0]!.id, `app-${appId}`, appId, CANONICAL_COLUMNS);
  }
  const systemIds = new Set(next.pages.flatMap((page) => page.items.filter((item): item is Extract<HomeScreenItem, { type: "app" }> => item.type === "app" && ["devices", "settings"].includes(item.appId)).map((item) => item.id)));
  const legacyRecommendedDock = ["app-lights", "app-climate", "app-switches"];
  const usesLegacyRecommendedDock = next.dock.length === legacyRecommendedDock.length && legacyRecommendedDock.every((id) => next.dock.includes(id));
  return { ...next, dock: next.dock.filter((id) => !systemIds.has(id) && !(usesLegacyRecommendedDock && id === "app-lights")) };
}

function gridStyle(item: HomeScreenItem): CSSProperties {
  return { gridColumn: `${item.position.x + 1} / span ${item.position.width}`, gridRow: `${item.position.y + 1} / span ${item.position.height}`, "--item-width": item.position.width, "--item-height": item.position.height } as CSSProperties;
}

function describeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && error !== null) {
    const candidate = error as { code?: unknown; message?: unknown };
    const message = typeof candidate.message === "string" ? candidate.message : undefined;
    const code = typeof candidate.code === "string" ? candidate.code : undefined;
    if (message && code) return `${message} (${code})`;
    if (message) return message;
  }
  return String(error);
}

