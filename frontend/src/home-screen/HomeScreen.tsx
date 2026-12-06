import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import type { AppDefinition } from "../apps/registry";
import type { ConfigurationEnvelope, HomeAssistantAdapter, HomeScreenConfiguration, HomeScreenItem } from "../core/services/adapter";
import { createLocalId } from "../core/ids/local-id";
import { canonicalDropPosition, columnsForWidth, moveItem, moveItemToPosition, projectLayout, resolveRowStep, type MoveDirection } from "./layout-engine";
import { CANONICAL_COLUMNS, createDefaultHomeScreen } from "./default-layout";
import { addPage, deletePage, moveItemBetweenPages, renamePage, reorderPage } from "./page-management";
import "./home-screen.css";

export function HomeScreen({ adapter, apps, onOpenApp }: { adapter: HomeAssistantAdapter; apps: AppDefinition[]; onOpenApp: (appId: string) => void }) {
  const [envelope, setEnvelope] = useState<ConfigurationEnvelope>();
  const [isAdmin, setIsAdmin] = useState(false);
  const [draft, setDraft] = useState<HomeScreenConfiguration>();
  const [baseline, setBaseline] = useState<HomeScreenConfiguration>();
  const [history, setHistory] = useState<HomeScreenConfiguration[]>([]);
  const [activePageId, setActivePageId] = useState("main");
  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState("Loading layout…");
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const [draggingId, setDraggingId] = useState<string>();
  const [newPageName, setNewPageName] = useState("");
  const [pageName, setPageName] = useState("");
  const gridRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ itemId: string; pointerId: number; startX: number; startY: number; active: boolean } | undefined>(undefined);

  const defaults = useMemo(() => createDefaultHomeScreen(apps), [apps]);

  useEffect(() => {
    Promise.all([adapter.getConfiguration(), adapter.getInfo()]).then(([configuration, info]) => {
      const profile = configuration.configuration.profiles[configuration.configuration.activeProfileId];
      const layout = profile && profile.homeScreen.pages.some((page) => page.items.length > 0) ? profile.homeScreen : defaults;
      setEnvelope(configuration);
      setIsAdmin(info.isAdmin);
      setDraft(structuredClone(layout));
      setBaseline(structuredClone(layout));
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

  if (!draft) return <p className="home-layout-status" role="status">{status}</p>;
  const activePage = draft.pages.find((page) => page.id === activePageId) ?? draft.pages[0]!;
  const columns = columnsForWidth(viewportWidth);
  const projectedItems = projectLayout(activePage.items, CANONICAL_COLUMNS, columns);
  const dockIds = new Set(draft.dock);
  const pageItems = projectedItems.filter((item) => !dockIds.has(item.id));
  const allItems = draft.pages.flatMap((page) => page.items);
  const dockItems = draft.dock.map((id) => allItems.find((item) => item.id === id)).filter((item): item is HomeScreenItem => Boolean(item));

  const updateLayout = (next: HomeScreenConfiguration) => {
    setHistory((current) => [...current.slice(-19), structuredClone(draft)]);
    setDraft(next);
  };

  const move = (itemId: string, direction: MoveDirection) => {
    const pages = draft.pages.map((page) => page.id === activePage.id ? { ...page, items: moveItem(page.items, itemId, direction, CANONICAL_COLUMNS) } : page);
    updateLayout({ ...draft, pages });
  };

  const startDrag = (itemId: string, event: ReactPointerEvent<HTMLDivElement>) => {
    if (!editing || (event.target as HTMLElement).closest(".launcher-moves")) return;
    dragRef.current = { itemId, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, active: false };
  };

  const continueDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.active && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 8) return;
    drag.active = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDraggingId(drag.itemId);
    event.preventDefault();
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = undefined;
    setDraggingId(undefined);
    if (!drag?.active || drag.pointerId !== event.pointerId || !gridRef.current) return;
    const bounds = gridRef.current.getBoundingClientRect();
    const styles = window.getComputedStyle(gridRef.current);
    const rowHeight = Number.parseFloat(styles.getPropertyValue("--home-row-height"));
    const measuredRowHeight = gridRef.current.querySelector<HTMLElement>(".home-launcher")?.getBoundingClientRect().height ?? 0;
    const rowGap = Number.parseFloat(styles.rowGap || styles.gap || "0");
    const rowStep = resolveRowStep(rowHeight, measuredRowHeight, rowGap);
    const target = canonicalDropPosition(event.clientX, event.clientY, bounds, columns, CANONICAL_COLUMNS, rowStep);
    const pages = draft.pages.map((page) => page.id === activePage.id ? { ...page, items: moveItemToPosition(page.items, drag.itemId, target.x, target.y, CANONICAL_COLUMNS) } : page);
    updateLayout({ ...draft, pages });
    setStatus("Layout changed. Save to keep it.");
  };

  const save = async () => {
    if (!envelope || !isAdmin) return;
    setStatus("Saving layout…");
    const profileId = envelope.configuration.activeProfileId;
    const profile = envelope.configuration.profiles[profileId];
    if (!profile) return;
    try {
      const configuration = { ...envelope.configuration, profiles: { ...envelope.configuration.profiles, [profileId]: { ...profile, homeScreen: draft } } };
      const saved = await adapter.saveConfiguration(envelope.revision, configuration);
      setEnvelope(saved);
      setBaseline(structuredClone(draft));
      setHistory([]);
      setEditing(false);
      setStatus(`Layout saved at revision ${saved.revision}.`);
    } catch (error) {
      setStatus(`Layout save failed: ${describeError(error)}`);
    }
  };

  const cancel = () => {
    if (baseline) setDraft(structuredClone(baseline));
    setHistory([]);
    setEditing(false);
    setStatus("Layout changes cancelled.");
  };

  const undo = () => {
    const previous = history.at(-1);
    if (!previous) return;
    setDraft(previous);
    setHistory((current) => current.slice(0, -1));
  };

  const selectPage = (pageId: string) => {
    const page = draft.pages.find((candidate) => candidate.id === pageId);
    setActivePageId(pageId);
    setPageName(page?.name ?? "");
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

  return (
    <section className={`home-layout ${editing ? "editing" : ""}`} aria-labelledby="home-layout-title">
      <div className="section-heading"><div><p className="eyebrow">Home screen</p><h2 id="home-layout-title">{activePage.name}</h2></div><button type="button" className="edit-layout" onClick={() => setEditing(true)} disabled={editing || !isAdmin}>Edit</button></div>
      <p className="home-layout-status" role="status">{status}{!isAdmin ? " Read-only for non-admin users." : ""}</p>
      {(editing || draft.pages.length > 1) && <div className="page-tabs" role="tablist" aria-label="Home screen pages">{draft.pages.map((page) => <button type="button" role="tab" aria-selected={page.id === activePage.id} key={page.id} onClick={() => selectPage(page.id)}>{page.name}</button>)}</div>}
      {editing && <div className="edit-toolbar" aria-label="Layout editing controls"><button type="button" onClick={undo} disabled={history.length === 0}>Undo</button><button type="button" onClick={() => updateLayout(defaults)}>Restore defaults</button><button type="button" onClick={cancel}>Cancel</button><button type="button" className="primary" onClick={() => void save()}>Save layout</button></div>}
      {editing && <div className="page-editor" aria-label="Page editing controls"><label>Page name<input aria-label="Current page name" value={pageName} maxLength={80} onChange={(event) => setPageName(event.target.value)} /></label><button type="button" onClick={() => updateLayout(renamePage(draft, activePage.id, pageName))} disabled={!pageName.trim() || pageName.trim() === activePage.name}>Rename</button><button type="button" onClick={() => updateLayout(reorderPage(draft, activePage.id, "left"))} disabled={draft.pages[0]?.id === activePage.id}>Move page left</button><button type="button" onClick={() => updateLayout(reorderPage(draft, activePage.id, "right"))} disabled={draft.pages.at(-1)?.id === activePage.id}>Move page right</button><button type="button" onClick={removePage} disabled={draft.pages.length === 1}>Delete page</button><label>New page<input aria-label="New page name" value={newPageName} maxLength={80} onChange={(event) => setNewPageName(event.target.value)} /></label><button type="button" onClick={createPage} disabled={!newPageName.trim() || draft.pages.length >= 20}>Add page</button></div>}
      <div ref={gridRef} className={`home-grid ${draggingId ? "is-dragging" : ""}`} style={{ "--home-columns": columns } as CSSProperties}>
        {pageItems.map((item) => <Launcher key={item.id} item={item} apps={apps} editing={editing} dragging={draggingId === item.id} pages={draft.pages.filter((page) => page.id !== activePage.id)} onOpenApp={onOpenApp} onMove={move} onMoveToPage={moveToPage} onPointerDown={startDrag} onPointerMove={continueDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} />)}
      </div>
      {dockItems.length > 0 && <div className="home-dock" aria-label="Dock">{dockItems.map((item) => <Launcher key={item.id} item={item} apps={apps} editing={editing} onOpenApp={onOpenApp} onMove={move} dock />)}</div>}
    </section>
  );
}

function Launcher({ item, apps, editing, dragging = false, pages = [], onOpenApp, onMove, onMoveToPage, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, dock = false }: { item: HomeScreenItem; apps: AppDefinition[]; editing: boolean; dragging?: boolean; pages?: { id: string; name: string }[]; onOpenApp: (appId: string) => void; onMove: (itemId: string, direction: MoveDirection) => void; onMoveToPage?: (itemId: string, pageId: string) => void; onPointerDown?: (itemId: string, event: ReactPointerEvent<HTMLDivElement>) => void; onPointerMove?: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerUp?: (event: ReactPointerEvent<HTMLDivElement>) => void; onPointerCancel?: (event: ReactPointerEvent<HTMLDivElement>) => void; dock?: boolean }) {
  if (item.type !== "app") return <div className="home-placeholder" style={dock ? undefined : gridStyle(item)}>{item.type === "folder" ? item.name : item.widgetType}</div>;
  const app = apps.find((candidate) => candidate.id === item.appId);
  if (!app) return null;
  return <div className={`home-launcher ${dock ? "dock-launcher" : ""} ${dragging ? "dragging" : ""}`} style={dock ? undefined : gridStyle(item)} onPointerDown={(event) => onPointerDown?.(item.id, event)} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}><button type="button" className="launcher-button" onClick={() => !editing && onOpenApp(app.id)} aria-label={`${app.name}: ${app.description}`} aria-describedby={editing && !dock ? `${item.id}-drag-help` : undefined}><span className={`app-icon app-${app.id}`} aria-hidden="true">{app.icon}</span><span className="launcher-name">{app.name}</span></button>{editing && !dock && <><span className="sr-only" id={`${item.id}-drag-help`}>Drag to reposition, or use the directional move buttons.</span><div className="launcher-moves" aria-label={`Move ${app.name}`}><button type="button" aria-label={`Move ${app.name} left`} onClick={() => onMove(item.id, "left")}>←</button><button type="button" aria-label={`Move ${app.name} up`} onClick={() => onMove(item.id, "up")}>↑</button><button type="button" aria-label={`Move ${app.name} down`} onClick={() => onMove(item.id, "down")}>↓</button><button type="button" aria-label={`Move ${app.name} right`} onClick={() => onMove(item.id, "right")}>→</button></div>{pages.length > 0 && <select className="move-page-select" aria-label={`Move ${app.name} to page`} defaultValue="" onChange={(event) => { if (event.target.value) onMoveToPage?.(item.id, event.target.value); }}><option value="" disabled>Move to page…</option>{pages.map((page) => <option key={page.id} value={page.id}>{page.name}</option>)}</select>}</>}</div>;
}

function gridStyle(item: HomeScreenItem): CSSProperties {
  return { gridColumn: `${item.position.x + 1} / span ${item.position.width}`, gridRow: `${item.position.y + 1} / span ${item.position.height}` };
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

