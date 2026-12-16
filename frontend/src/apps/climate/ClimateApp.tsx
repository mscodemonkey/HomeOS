import { createElement, useState } from "react";
import { AppFrame, EmptyState, ErrorState } from "../../components/AppFrame";
import { BottomSheet } from "../../components/BottomSheet";
import { resolveCapabilities } from "../../core/capabilities/resolver";
import type { HomeOSAppProps } from "../registry";
import type { HassEntity } from "../../types/home-assistant";
import { useAppEntities } from "../framework/useAppEntities";
import { useConfirmedAction } from "../framework/useConfirmedAction";
import styles from "./climate-app.css?inline";

export function ClimateApp({ adapter, onBack, onManage }: HomeOSAppProps) {
  const { entities, groups, loading, error, recovering } = useAppEntities(adapter, "climate", ["climate"]);
  const [selectedId, setSelectedId] = useState<string>();
  const active = entities.filter(({ registry }) => activeClimate(adapter.getEntity(registry.entity_id))).length;
  const selected = entities.find(({ registry }) => registry.entity_id === selectedId);
  return <AppFrame title="Climate" subtitle={`${active} of ${entities.length} active`} onBack={onBack} actions={<button type="button" onClick={onManage}>Manage devices</button>}><style>{styles}</style>{error ? <ErrorState>{error}</ErrorState> : loading ? <p className="app-loading" role="status">Loading climate…</p> : entities.length === 0 ? <EmptyState title="No climate devices included">Add climate entities from Devices or change the Climate inclusion policy.</EmptyState> : <div className="climate-rooms">{[...groups.entries()].map(([room, items]) => <section className="climate-room" key={room} aria-labelledby={`climate-${slug(room)}`}><header><h2 id={`climate-${slug(room)}`}>{room}</h2><span>{items.filter(({ registry }) => activeClimate(adapter.getEntity(registry.entity_id))).length} active</span></header><div className="climate-grid">{items.map(({ registry, displayName }) => <ClimateCard key={registry.entity_id} entity={adapter.getEntity(registry.entity_id)} name={displayName} recovering={recovering} onOpen={() => setSelectedId(registry.entity_id)} />)}</div></section>)}</div>}{selected && <ClimateDetails adapter={adapter} entityId={selected.registry.entity_id} name={selected.displayName} onClose={() => setSelectedId(undefined)} />}</AppFrame>;
}

function ClimateCard({ entity, name, recovering, onOpen }: { entity: HassEntity | undefined; name: string; recovering: boolean; onOpen: () => void }) {
  const unresolved = !entity || ["unavailable", "unknown"].includes(entity.state);
  const starting = recovering && unresolved;
  const unavailable = unresolved && !starting;
  const unit = temperatureUnit(entity);
  const current = numberValue(entity?.attributes.current_temperature);
  const target = numberValue(entity?.attributes.temperature);
  const active = activeClimate(entity);
  const state = starting ? "Starting up…" : unavailable ? "No response" : humanise(entity?.state ?? "off");
  return <article className={`climate-card ${active ? "active" : "off"} ${starting ? "starting" : unavailable ? "unavailable" : ""}`}><button type="button" disabled={starting || unavailable} aria-busy={starting} aria-disabled={starting || unavailable} aria-pressed={active} onClick={onOpen} aria-label={`${name}. ${state}. Current ${formatTemperature(current, unit)}. Target ${formatTemperature(target, unit)}.`}><span className={`climate-icon ${starting ? "feedback-connecting" : ""}`} aria-hidden="true">{createElement("ha-icon", { icon: unavailable || starting ? "mdi:thermostat-off" : "mdi:thermostat" })}</span><span className="climate-name"><strong>{name}</strong><small>{state}</small></span><span className="climate-readings"><span><small>Current</small><b>{formatTemperature(current, unit)}</b></span><span><small>Target</small><b>{formatTemperature(target, unit)}</b></span></span></button></article>;
}

function ClimateDetails({ adapter, entityId, name, onClose }: { adapter: HomeOSAppProps["adapter"]; entityId: string; name: string; onClose: () => void }) {
  const entity = adapter.getEntity(entityId);
  const unit = temperatureUnit(entity);
  const minimum = numberValue(entity?.attributes.min_temp) ?? 7;
  const maximum = numberValue(entity?.attributes.max_temp) ?? 35;
  const step = numberValue(entity?.attributes.target_temp_step) ?? (unit === "°F" ? 1 : 0.5);
  const liveTarget = numberValue(entity?.attributes.temperature);
  const [target, setTarget] = useState(() => alignStep(liveTarget ?? minimum, minimum, maximum, step));
  const { phase, error, run } = useConfirmedAction(adapter, entityId);
  const setTemperature = (value: number) => { const next = alignStep(value, minimum, maximum, step); setTarget(next); void run({ request: { domain: "climate", service: "set_temperature", target: { entity_id: entityId }, data: { temperature: next } }, confirmed: (candidate) => { const actual = numberValue(candidate?.attributes.temperature); return actual !== undefined && Math.abs(actual - next) <= step / 2; }, timeoutMessage: "Home Assistant did not confirm the target temperature" }); };
  const supportsTarget = resolveCapabilities(entity).includes("target_temperature");
  return <BottomSheet title={name} onClose={onClose}><style>{styles}</style><div className="climate-details"><div className={`temperature-dial feedback-${phase}`}><span>Target</span><strong>{formatTemperature(target, unit)}</strong><small>Current {formatTemperature(numberValue(entity?.attributes.current_temperature), unit)}</small></div>{supportsTarget ? <div className="temperature-stepper" aria-label={`${name} target temperature`}><button type="button" aria-label={`Decrease ${name} target temperature`} disabled={phase === "pending" || target <= minimum} onClick={() => setTemperature(target - step)}>−</button><output aria-live="polite">{minimum}{unit}–{maximum}{unit} · {step}{unit} steps</output><button type="button" aria-label={`Increase ${name} target temperature`} disabled={phase === "pending" || target >= maximum} onClick={() => setTemperature(target + step)}>+</button></div> : <p>This device does not expose a target temperature.</p>}<p className="climate-mode">Mode <strong>{humanise(entity?.state ?? "off")}</strong></p>{error && <span className="climate-error" role="alert">{error}</span>}</div></BottomSheet>;
}

function activeClimate(entity: HassEntity | undefined): boolean { return Boolean(entity && !["off", "unavailable", "unknown"].includes(entity.state)); }
function temperatureUnit(entity: HassEntity | undefined): string { return typeof entity?.attributes.temperature_unit === "string" ? entity.attributes.temperature_unit : typeof entity?.attributes.unit_of_measurement === "string" ? entity.attributes.unit_of_measurement : ""; }
function numberValue(value: unknown): number | undefined { return typeof value === "number" && Number.isFinite(value) ? value : undefined; }
function formatTemperature(value: number | undefined, unit: string): string { return value === undefined ? "—" : `${value}${unit}`; }
function alignStep(value: number, minimum: number, maximum: number, step: number): number { return Math.min(maximum, Math.max(minimum, Number((minimum + Math.round((value - minimum) / step) * step).toFixed(2)))); }
function humanise(value: string): string { return value.replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase()); }
function slug(value: string): string { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
