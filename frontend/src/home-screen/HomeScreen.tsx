import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { AppDefinition } from "../apps/registry";
import type { ConfigurationEnvelope, HomeAssistantAdapter, HomeScreenConfiguration, HomeScreenItem } from "../core/services/adapter";
import { columnsForWidth, moveItem, projectLayout, type MoveDirection } from "./layout-engine";
import { CANONICAL_COLUMNS, createDefaultHomeScreen } from "./default-layout";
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
      setStatus(profile?.homeScreen.pages.some((page) => page.items.length > 0) ? "Layout loaded." : "Recommended layout ready to save.");
    }).catch((error: unknown) => setStatus(`Could not load layout: ${String(error)}`));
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
  const dockItems = draft.dock.map((id) => activePage.items.find((item) => item.id === id)).filter((item): item is HomeScreenItem => Boolean(item));

  const updateLayout = (next: HomeScreenConfiguration) => {
    setHistory((current) => [...current.slice(-19), structuredClone(draft)]);
    setDraft(next);
  };

  const move = (itemId: string, direction: MoveDirection) => {
    const pages = draft.pages.map((page) => page.id === activePage.id ? { ...page, items: moveItem(page.items, itemId, direction, CANONICAL_COLUMNS) } : page);
    updateLayout({ ...draft, pages });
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
      setStatus(`Layout save failed: ${String(error)}`);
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

  return (
    <section className={`home-layout ${editing ? "editing" : ""}`} aria-labelledby="home-layout-title">
      <div className="section-heading"><div><p className="eyebrow">Home screen</p><h2 id="home-layout-title">{activePage.name}</h2></div><button type="button" className="edit-layout" onClick={() => setEditing(true)} disabled={editing || !isAdmin}>Edit</button></div>
      <p className="home-layout-status" role="status">{status}{!isAdmin ? " Read-only for non-admin users." : ""}</p>
      {draft.pages.length > 1 && <div className="page-tabs" role="tablist" aria-label="Home screen pages">{draft.pages.map((page) => <button type="button" role="tab" aria-selected={page.id === activePage.id} key={page.id} onClick={() => setActivePageId(page.id)}>{page.name}</button>)}</div>}
      {editing && <div className="edit-toolbar" aria-label="Layout editing controls"><button type="button" onClick={undo} disabled={history.length === 0}>Undo</button><button type="button" onClick={() => updateLayout(defaults)}>Restore defaults</button><button type="button" onClick={cancel}>Cancel</button><button type="button" className="primary" onClick={() => void save()}>Save layout</button></div>}
      <div className="home-grid" style={{ "--home-columns": columns } as CSSProperties}>
        {pageItems.map((item) => <Launcher key={item.id} item={item} apps={apps} editing={editing} onOpenApp={onOpenApp} onMove={move} />)}
      </div>
      {dockItems.length > 0 && <div className="home-dock" aria-label="Dock">{dockItems.map((item) => <Launcher key={item.id} item={item} apps={apps} editing={editing} onOpenApp={onOpenApp} onMove={move} dock />)}</div>}
    </section>
  );
}

function Launcher({ item, apps, editing, onOpenApp, onMove, dock = false }: { item: HomeScreenItem; apps: AppDefinition[]; editing: boolean; onOpenApp: (appId: string) => void; onMove: (itemId: string, direction: MoveDirection) => void; dock?: boolean }) {
  if (item.type !== "app") return <div className="home-placeholder" style={dock ? undefined : gridStyle(item)}>{item.type === "folder" ? item.name : item.widgetType}</div>;
  const app = apps.find((candidate) => candidate.id === item.appId);
  if (!app) return null;
  return <div className={`home-launcher ${dock ? "dock-launcher" : ""}`} style={dock ? undefined : gridStyle(item)}><button type="button" className="launcher-button" onClick={() => !editing && onOpenApp(app.id)} aria-label={`${app.name}: ${app.description}`}><span className={`app-icon app-${app.id}`} aria-hidden="true">{app.icon}</span><span className="launcher-name">{app.name}</span></button>{editing && !dock && <div className="launcher-moves" aria-label={`Move ${app.name}`}><button type="button" aria-label={`Move ${app.name} left`} onClick={() => onMove(item.id, "left")}>←</button><button type="button" aria-label={`Move ${app.name} up`} onClick={() => onMove(item.id, "up")}>↑</button><button type="button" aria-label={`Move ${app.name} down`} onClick={() => onMove(item.id, "down")}>↓</button><button type="button" aria-label={`Move ${app.name} right`} onClick={() => onMove(item.id, "right")}>→</button></div>}</div>;
}

function gridStyle(item: HomeScreenItem): CSSProperties {
  return { gridColumn: `${item.position.x + 1} / span ${item.position.width}`, gridRow: `${item.position.y + 1} / span ${item.position.height}` };
}

