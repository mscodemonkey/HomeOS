import { useEffect, useMemo, useState } from "react";
import { appRegistry } from "../apps/registry";
import { createLocalId } from "../core/ids/local-id";
import type { ConfigurationEnvelope, ControlCentreItem, HomeAssistantAdapter } from "../core/services/adapter";
import styles from "./control-centre.css?inline";

export function ControlCentre({ adapter, onOpenApp }: { adapter: HomeAssistantAdapter; onOpenApp: (appId: string) => void }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [envelope, setEnvelope] = useState<ConfigurationEnvelope>();
  const [items, setItems] = useState<ControlCentreItem[]>([]);
  const [baseline, setBaseline] = useState<ControlCentreItem[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [kind, setKind] = useState<ControlCentreItem["type"]>("entity");
  const [targetId, setTargetId] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    const [next, info] = await Promise.all([adapter.getConfiguration(), adapter.getInfo()]);
    const profile = next.configuration.profiles[next.configuration.activeProfileId];
    const controls = profile?.controlCentre.items ?? [];
    setEnvelope(next); setItems(structuredClone(controls)); setBaseline(structuredClone(controls)); setIsAdmin(info.isAdmin);
  };
  // Opening the external configuration surface intentionally refreshes its server snapshot.
  /* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => { if (open) void load().catch((error: unknown) => setMessage(String(error))); }, [open]);
  /* eslint-enable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */

  const profile = envelope?.configuration.profiles[envelope.configuration.activeProfileId];
  const targets = useMemo(() => {
    if (kind === "app") return appRegistry.map((app) => ({ id: app.id, name: app.name }));
    if (kind === "group") return (profile?.groups ?? []).map((group) => ({ id: group.id, name: group.name }));
    return adapter.getStates().filter((entity) => kind === "scene" ? entity.entity_id.startsWith("scene.") : kind === "script" ? entity.entity_id.startsWith("script.") : !entity.entity_id.startsWith("scene.") && !entity.entity_id.startsWith("script.")).map((entity) => ({ id: entity.entity_id, name: entityName(entity) })).sort((a, b) => a.name.localeCompare(b.name));
  }, [adapter, kind, profile?.groups]);

  const add = () => {
    const target = targets.find((candidate) => candidate.id === targetId);
    if (!target || items.length >= 24) return;
    setItems((current) => [...current, { id: createLocalId("control"), type: kind, targetId, name: target.name, size: "small" }]);
    setTargetId("");
  };
  const move = (index: number, direction: -1 | 1) => setItems((current) => { const target = index + direction; if (target < 0 || target >= current.length) return current; const next = [...current]; [next[index], next[target]] = [next[target]!, next[index]!]; return next; });
  const save = async () => {
    if (!envelope || !profile || !isAdmin) return;
    setMessage("Saving…");
    try {
      const latest = await adapter.getConfiguration();
      const active = latest.configuration.profiles[latest.configuration.activeProfileId];
      if (!active) throw new Error("Active profile no longer exists");
      const configuration = { ...latest.configuration, profiles: { ...latest.configuration.profiles, [active.id]: { ...active, controlCentre: { items } } } };
      const saved = await adapter.saveConfiguration(latest.revision, configuration);
      setEnvelope(saved); setBaseline(structuredClone(items)); setEditing(false); setMessage(`Saved revision ${saved.revision}.`);
    } catch (error) { setMessage(`Save failed: ${String(error)}`); }
  };
  const cancel = () => { setItems(structuredClone(baseline)); setEditing(false); setMessage("Changes cancelled."); };

  return <><style data-homeos-styles="control-centre">{styles}</style><button type="button" className="control-centre-trigger" aria-label="Open Control Centre" onClick={() => setOpen(true)}>⌁</button>{open && <aside className="control-centre" role="dialog" aria-modal="true" aria-labelledby="control-centre-title"><header><div><p>HOMEOS</p><h2 id="control-centre-title">Control Centre</h2></div><button type="button" aria-label="Close Control Centre" onClick={() => setOpen(false)}>×</button></header><p className="control-message" role="status">{message}</p>{editing && <section className="control-editor" aria-label="Control Centre editor"><label>Control type<select value={kind} onChange={(event) => { setKind(event.target.value as ControlCentreItem["type"]); setTargetId(""); }}><option value="entity">Entity</option><option value="scene">Scene</option><option value="script">Script</option><option value="group">Group</option><option value="app">App</option></select></label><label>Target<select value={targetId} onChange={(event) => setTargetId(event.target.value)}><option value="">Choose…</option>{targets.map((target) => <option value={target.id} key={target.id}>{target.name}</option>)}</select></label><button type="button" onClick={add} disabled={!targetId}>Add control</button></section>}<div className="control-grid">{items.length === 0 && <p>No controls yet.</p>}{items.map((item, index) => <Control key={item.id} item={item} adapter={adapter} profile={profile} onOpenApp={(appId) => { onOpenApp(appId); setOpen(false); }} editing={editing} onRemove={() => setItems((current) => current.filter((control) => control.id !== item.id))} onResize={() => setItems((current) => current.map((control) => control.id === item.id ? { ...control, size: control.size === "small" ? "wide" : "small" } : control))} onMoveUp={() => move(index, -1)} onMoveDown={() => move(index, 1)} first={index === 0} last={index === items.length - 1} />)}</div><footer>{editing ? <><button type="button" onClick={cancel}>Cancel</button><button type="button" onClick={() => void save()}>Save</button></> : <button type="button" onClick={() => setEditing(true)} disabled={!isAdmin}>Edit controls</button>}</footer></aside>}</>;
}

function Control({ item, adapter, profile, onOpenApp, editing, onRemove, onResize, onMoveUp, onMoveDown, first, last }: { item: ControlCentreItem; adapter: HomeAssistantAdapter; profile: ConfigurationEnvelope["configuration"]["profiles"][string] | undefined; onOpenApp: (id: string) => void; editing: boolean; onRemove: () => void; onResize: () => void; onMoveUp: () => void; onMoveDown: () => void; first: boolean; last: boolean }) {
  const [message, setMessage] = useState("");
  const entity = adapter.getEntity(item.targetId);
  const activate = async () => {
    if (item.type === "app") return onOpenApp(item.targetId);
    if (item.type === "group") {
      const group = profile?.groups.find((candidate) => candidate.id === item.targetId);
      const lights = [...new Set((group?.entityIds ?? []).filter((id) => id.startsWith("light.")))];
      if (!lights.length) return setMessage("No compatible lights");
      const anyOn = lights.some((id) => adapter.getEntity(id)?.state === "on");
      const result = await adapter.callService({ domain: "light", service: anyOn ? "turn_off" : "turn_on", target: { entity_id: lights } });
      return setMessage(result.success ? "Command sent" : result.error || "Action failed");
    }
    if (item.type === "scene" || item.type === "script") {
      const result = await adapter.callService({ domain: item.type, service: "turn_on", target: { entity_id: item.targetId } });
      return setMessage(result.success ? "Activated" : result.error || "Action failed");
    }
    if (entity?.entity_id.startsWith("light.")) {
      const result = await adapter.callService({ domain: "light", service: entity.state === "on" ? "turn_off" : "turn_on", target: { entity_id: item.targetId } });
      return setMessage(result.success ? "Command sent" : result.error || "Action failed");
    }
    setMessage(entity ? `${entity.state}${typeof entity.attributes.unit_of_measurement === "string" ? ` ${entity.attributes.unit_of_measurement}` : ""}` : "Unavailable");
  };
  return <article className={`control-item ${item.size}`}><button type="button" onClick={() => void activate()} disabled={editing} aria-label={`${item.name} control`}><strong>{item.name}</strong><span>{item.type === "entity" && entity ? entity.state : item.type}</span></button>{message && <small role="status">{message}</small>}{editing && <div className="control-edit-actions"><button type="button" onClick={onMoveUp} disabled={first} aria-label={`Move ${item.name} up`}>↑</button><button type="button" onClick={onMoveDown} disabled={last} aria-label={`Move ${item.name} down`}>↓</button><button type="button" onClick={onResize}>{item.size === "small" ? "Wide" : "Small"}</button><button type="button" onClick={onRemove}>Remove</button></div>}</article>;
}

function entityName(entity: { entity_id: string; attributes: Record<string, unknown> }) { return typeof entity.attributes.friendly_name === "string" ? entity.attributes.friendly_name : entity.entity_id; }
