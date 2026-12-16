import { createElement, useEffect, useMemo, useRef, useState } from "react";
import { AppFrame, EmptyState, ErrorState } from "../../components/AppFrame";
import { BottomSheet } from "../../components/BottomSheet";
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
  const [selectedId, setSelectedId] = useState<string>();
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
  const selected = entities.find(({ registry }) => registry.entity_id === selectedId);
  return <AppFrame title="Lights" subtitle={`${onCount} of ${entities.length} on`} onBack={onBack} actions={<button type="button" onClick={onManage}>Manage devices</button>}><style>{styles}</style>{error ? <ErrorState>{error}</ErrorState> : !registries || !configuration ? <p className="app-loading" role="status">Loading lights…</p> : entities.length === 0 ? <EmptyState title="No lights included">Add compatible lights from Devices or change the Lights inclusion policy.</EmptyState> : <div className="room-sections">{[...rooms.entries()].map(([room, items]) => <section key={room} className="room-section" aria-labelledby={`room-${slug(room)}`}><header><h2 id={`room-${slug(room)}`}>{room}</h2><span>{items.filter(({ registry }) => adapter.getEntity(registry.entity_id)?.state === "on").length} on</span></header><div className="device-grid">{items.map(({ registry, displayName }) => <LightPill key={registry.entity_id} adapter={adapter} entityId={registry.entity_id} registryIcon={registry.icon ?? undefined} name={displayName} pending={pending.has(registry.entity_id)} message={message[registry.entity_id]} onToggle={(turnOn) => void toggle(registry.entity_id, turnOn)} onDetails={() => setSelectedId(registry.entity_id)} />)}</div></section>)}</div>}{selected && <LightDetails adapter={adapter} entityId={selected.registry.entity_id} name={selected.displayName} onClose={() => setSelectedId(undefined)} />}</AppFrame>;
}

function LightPill({ adapter, entityId, registryIcon, name, pending, message, onToggle, onDetails }: { adapter: HomeAssistantAdapter; entityId: string; registryIcon: string | undefined; name: string; pending: boolean; message: string | undefined; onToggle: (turnOn: boolean) => void; onDetails: () => void }) {
  const entity = adapter.getEntity(entityId);
  const unavailable = !entity || ["unavailable", "unknown"].includes(entity.state);
  const isOn = entity?.state === "on";
  const brightness = typeof entity?.attributes.brightness === "number" ? Math.round(entity.attributes.brightness / 2.55) : undefined;
  const assignedIcon = typeof entity?.attributes.icon === "string" ? entity.attributes.icon : registryIcon ?? "mdi:lightbulb";
  const timer = useRef<number | undefined>(undefined);
  const longPressed = useRef(false);
  const startPress = () => { longPressed.current = false; timer.current = window.setTimeout(() => { longPressed.current = true; onDetails(); }, 550); };
  const endPress = () => { if (timer.current) window.clearTimeout(timer.current); };
  const activate = () => { if (longPressed.current) { longPressed.current = false; return; } if (!unavailable && !pending) onToggle(!isOn); };
  const stateText = unavailable ? "No response" : isOn && brightness !== undefined ? `${brightness}%` : isOn ? "On" : "Off";
  return <article className={`light-pill ${isOn ? "on" : "off"} ${unavailable ? "unavailable" : ""}`}><button type="button" className="light-pill-button" aria-label={`${isOn ? "Turn off" : "Turn on"} ${name}. ${stateText}. Long press for controls.`} aria-disabled={unavailable || pending} aria-keyshortcuts="Shift+Enter" aria-pressed={isOn} disabled={pending} onPointerDown={startPress} onPointerUp={endPress} onPointerCancel={endPress} onPointerLeave={endPress} onKeyDown={(event) => { if (event.key === "Enter" && event.shiftKey) { event.preventDefault(); longPressed.current = true; onDetails(); } }} onClick={activate}><span className="light-state-icon" aria-hidden="true">{createElement("ha-icon", { icon: assignedIcon })}</span><span className="light-copy"><strong>{name}</strong><small>{stateText}</small></span>{unavailable && <span className="unavailable-mark" aria-hidden="true">!</span>}</button>{message && <p role={message === "Command sent" ? "status" : "alert"}>{message}</p>}</article>;
}

function LightDetails({ adapter, entityId, name, onClose }: { adapter: HomeAssistantAdapter; entityId: string; name: string; onClose: () => void }) {
  const entity = adapter.getEntity(entityId);
  const capabilities = resolveCapabilities(entity);
  const [brightness, setBrightness] = useState(() => typeof entity?.attributes.brightness === "number" ? Math.max(1, Math.round(entity.attributes.brightness / 2.55)) : 100);
  const minimumKelvin = numberAttribute(entity?.attributes.min_color_temp_kelvin, 2000);
  const maximumKelvin = numberAttribute(entity?.attributes.max_color_temp_kelvin, 6500);
  const [kelvin, setKelvin] = useState(() => normaliseStep(numberAttribute(entity?.attributes.color_temp_kelvin, Math.round((minimumKelvin + maximumKelvin) / 2)), minimumKelvin, maximumKelvin, 50));
  const [colour, setColour] = useState(() => rgbToHex(entity?.attributes.rgb_color));
  const [effect, setEffect] = useState(() => typeof entity?.attributes.effect === "string" ? entity.attributes.effect : "");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const run = async (data: Record<string, unknown>) => { setPending(true); setStatus(""); const result = await adapter.callService({ domain: "light", service: "turn_on", target: { entity_id: entityId }, data }); setPending(false); setStatus(result.success ? "Command sent" : result.error ?? "Action failed"); };
  const effects = Array.isArray(entity?.attributes.effect_list) ? entity.attributes.effect_list.filter((value): value is string => typeof value === "string") : [];
  return <BottomSheet title={name} onClose={onClose}><div className="light-detail-controls">{capabilities.includes("brightness") && <label>Brightness <input aria-label={`${name} brightness`} type="range" min="1" max="100" value={brightness} disabled={pending} onChange={(event) => setBrightness(Number(event.target.value))} /><span>{brightness}%</span><button type="button" disabled={pending} onClick={() => void run({ brightness_pct: brightness })}>Apply brightness</button></label>}{capabilities.includes("colour_temperature") && <label>Colour temperature <input aria-label={`${name} colour temperature`} type="range" min={minimumKelvin} max={maximumKelvin} step="50" value={kelvin} disabled={pending} onChange={(event) => setKelvin(Number(event.target.value))} /><span>{kelvin} K</span><button type="button" disabled={pending} onClick={() => void run({ color_temp_kelvin: kelvin })}>Apply temperature</button></label>}{capabilities.includes("colour") && <label>Colour <input aria-label={`${name} colour`} type="color" value={colour} disabled={pending} onChange={(event) => setColour(event.target.value)} /><button type="button" disabled={pending} onClick={() => void run({ rgb_color: hexToRgb(colour) })}>Apply colour</button></label>}{capabilities.includes("effects") && <label>Effect <select aria-label={`${name} effect`} value={effect} disabled={pending} onChange={(event) => setEffect(event.target.value)}><option value="">Choose effect…</option>{effects.map((value) => <option key={value}>{value}</option>)}</select><button type="button" disabled={pending || !effect} onClick={() => void run({ effect })}>Apply effect</button></label>}{capabilities.length === 1 && <p>This light supports on/off only.</p>}{status && <p role={status === "Command sent" ? "status" : "alert"}>{status}</p>}</div></BottomSheet>;
}

function slug(value: string): string { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
function groupByRoom<T extends { areaName: string }>(items: T[]): Map<string, T[]> { const groups = new Map<string, T[]>(); for (const item of items) groups.set(item.areaName, [...(groups.get(item.areaName) ?? []), item]); return groups; }
function numberAttribute(value: unknown, fallback: number): number { return typeof value === "number" ? value : fallback; }
function normaliseStep(value: number, minimum: number, maximum: number, step: number): number { return Math.min(maximum, Math.max(minimum, minimum + Math.round((value - minimum) / step) * step)); }
function rgbToHex(value: unknown): string { if (!Array.isArray(value) || value.length < 3 || !value.slice(0, 3).every((item) => typeof item === "number")) return "#ffffff"; return `#${value.slice(0, 3).map((item) => Math.max(0, Math.min(255, Math.round(item as number))).toString(16).padStart(2, "0")).join("")}`; }
function hexToRgb(value: string): number[] { return [1, 3, 5].map((index) => Number.parseInt(value.slice(index, index + 2), 16)); }
