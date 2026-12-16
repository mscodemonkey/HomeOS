import { useEffect, useMemo, useState } from "react";
import { AppFrame, EmptyState, ErrorState } from "../../components/AppFrame";
import { resolveCapabilities } from "../../core/capabilities/resolver";
import type { ConfigurationEnvelope, HomeAssistantAdapter } from "../../core/services/adapter";
import type { RegistrySnapshot } from "../../types/home-assistant";
import { resolveAppEntities } from "../shared/resolve-app-entities";
import styles from "./lights-app.css?inline";

export function LightsApp({ adapter, onBack, onManage }: { adapter: HomeAssistantAdapter; onBack: () => void; onManage: () => void }) {
  const [, refresh] = useState(0);
  const [registries, setRegistries] = useState<RegistrySnapshot>();
  const [configuration, setConfiguration] = useState<ConfigurationEnvelope>();
  const [error, setError] = useState("");
  const [pending, setPending] = useState<Set<string>>(new Set());
  const [message, setMessage] = useState<Record<string, string>>({});
  useEffect(() => adapter.subscribe(() => refresh((value) => value + 1)), [adapter]);
  useEffect(() => { Promise.all([adapter.getRegistries(), adapter.getConfiguration()]).then(([nextRegistries, nextConfiguration]) => { setRegistries(nextRegistries); setConfiguration(nextConfiguration); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason))); }, [adapter]);
  const profile = configuration?.configuration.profiles[configuration.configuration.activeProfileId];
  const entities = useMemo(() => registries && profile ? resolveAppEntities("lights", ["light"], registries, profile, adapter) : [], [adapter, profile, registries]);
  const rooms = useMemo(() => groupByRoom(entities), [entities]);
  const onCount = entities.filter(({ registry }) => adapter.getEntity(registry.entity_id)?.state === "on").length;
  const toggle = async (entityId: string, turnOn: boolean) => {
    setPending((current) => new Set(current).add(entityId)); setMessage((current) => ({ ...current, [entityId]: "" }));
    const result = await adapter.callService({ domain: "light", service: turnOn ? "turn_on" : "turn_off", target: { entity_id: entityId } });
    setPending((current) => { const next = new Set(current); next.delete(entityId); return next; });
    setMessage((current) => ({ ...current, [entityId]: result.success ? "Command sent" : result.error ?? "Action failed" }));
  };
  return <AppFrame title="Lights" subtitle={`${onCount} of ${entities.length} on`} onBack={onBack} actions={<button type="button" onClick={onManage}>Manage devices</button>}><style>{styles}</style>{error ? <ErrorState>{error}</ErrorState> : !registries || !configuration ? <p className="app-loading" role="status">Loading lights…</p> : entities.length === 0 ? <EmptyState title="No lights included">Add compatible lights from Devices or change the Lights inclusion policy.</EmptyState> : <div className="room-sections">{[...rooms.entries()].map(([room, items]) => <section key={room} className="room-section" aria-labelledby={`room-${slug(room)}`}><header><h2 id={`room-${slug(room)}`}>{room}</h2><span>{items.filter(({ registry }) => adapter.getEntity(registry.entity_id)?.state === "on").length} on</span></header><div className="device-grid">{items.map(({ registry, displayName }) => { const entity = adapter.getEntity(registry.entity_id); const unavailable = !entity || ["unavailable", "unknown"].includes(entity.state); const isOn = entity?.state === "on"; const capabilities = resolveCapabilities(entity); return <article className={`device-card ${isOn ? "on" : ""}`} key={registry.entity_id}><button type="button" className="device-toggle" aria-label={`${isOn ? "Turn off" : "Turn on"} ${displayName}`} aria-pressed={isOn} disabled={unavailable || pending.has(registry.entity_id)} onClick={() => void toggle(registry.entity_id, !isOn)}><span aria-hidden="true">◉</span><strong>{displayName}</strong><small>{unavailable ? "Unavailable" : isOn ? "On" : "Off"}</small></button><div className="capability-summary" aria-label={`${displayName} capabilities`}>{capabilities.filter((capability) => capability !== "on_off").map((capability) => <span key={capability}>{capability.replaceAll("_", " ")}</span>)}</div>{message[registry.entity_id] && <p role={message[registry.entity_id] === "Command sent" ? "status" : "alert"}>{message[registry.entity_id]}</p>}</article>; })}</div></section>)}</div>}</AppFrame>;
}

function slug(value: string): string { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
function groupByRoom<T extends { areaName: string }>(items: T[]): Map<string, T[]> { const groups = new Map<string, T[]>(); for (const item of items) groups.set(item.areaName, [...(groups.get(item.areaName) ?? []), item]); return groups; }
