import { createElement, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { AppFrame, EmptyState, ErrorState } from "../../components/AppFrame";
import { BottomSheet } from "../../components/BottomSheet";
import { resolveCapabilities } from "../../core/capabilities/resolver";
import type { HomeOSAppProps } from "../registry";
import type { HassEntity } from "../../types/home-assistant";
import { useAppEntities } from "../framework/useAppEntities";
import { useConfirmedAction } from "../framework/useConfirmedAction";
import { climateArcAngle, climateArcPath, climateArcPoint, climateArcSample } from "./climate-arc";
import styles from "./climate-app.css?inline";

export function ClimateApp({ adapter, onBack, onManage }: HomeOSAppProps) {
  const { entities, groups, loading, error, recovering } = useAppEntities(adapter, "climate", ["climate"]);
  const [selectedId, setSelectedId] = useState<string>();
  const active = entities.filter(({ registry }) => activeClimate(adapter.getEntity(registry.entity_id))).length;
  const selected = entities.find(({ registry }) => registry.entity_id === selectedId);
  return <AppFrame title="Climate" subtitle={`${active} of ${entities.length} active`} onBack={onBack} actions={<button type="button" onClick={onManage}>Manage devices</button>}><style>{styles}</style>{error ? <ErrorState>{error}</ErrorState> : loading ? <p className="app-loading" role="status">Loading climate…</p> : entities.length === 0 ? <EmptyState title="No climate devices included">Add climate entities from Devices or change the Climate inclusion policy.</EmptyState> : <div className="climate-rooms">{[...groups.entries()].map(([room, items]) => <section className="climate-room" key={room} aria-labelledby={`climate-${slug(room)}`}><header><h2 id={`climate-${slug(room)}`}>{room}</h2><span>{items.filter(({ registry }) => activeClimate(adapter.getEntity(registry.entity_id))).length} active</span></header><div className="climate-grid">{items.map(({ registry, displayName }) => <ClimateCard key={registry.entity_id} adapter={adapter} entity={adapter.getEntity(registry.entity_id)} registryIcon={registry.icon ?? undefined} name={displayName} recovering={recovering} onOpen={() => setSelectedId(registry.entity_id)} />)}</div></section>)}</div>}{selected && <ClimateDetails adapter={adapter} entityId={selected.registry.entity_id} name={selected.displayName} deviceIdentity={selected.deviceIdentity} onClose={() => setSelectedId(undefined)} />}</AppFrame>;
}

function ClimateCard({ adapter, entity, registryIcon, name, recovering, onOpen }: { adapter: HomeOSAppProps["adapter"]; entity: HassEntity | undefined; registryIcon?: string | undefined; name: string; recovering: boolean; onOpen: () => void }) {
  const unresolved = !entity || ["unavailable", "unknown"].includes(entity.state);
  const starting = recovering && unresolved;
  const unavailable = unresolved && !starting;
  const unit = temperatureUnit(entity);
  const current = numberValue(entity?.attributes.current_temperature);
  const target = numberValue(entity?.attributes.temperature);
  const active = activeClimate(entity);
  const { phase, error, run } = useConfirmedAction(adapter, entity?.entity_id ?? "");
  const timer = useRef<number | undefined>(undefined);
  const longPressed = useRef(false);
  const startPress = () => { longPressed.current = false; timer.current = window.setTimeout(() => { longPressed.current = true; onOpen(); }, 550); };
  const endPress = () => { if (timer.current) window.clearTimeout(timer.current); };
  const toggle = () => { if (longPressed.current) { longPressed.current = false; return; } if (!entity || starting || unavailable || phase === "pending") return; const next = active ? "off" : "on"; void run({ request: { domain: "climate", service: `turn_${next}`, target: { entity_id: entity.entity_id } }, confirmed: (candidate) => next === "on" ? activeClimate(candidate) : candidate?.state === "off", timeoutMessage: `Home Assistant did not confirm ${next}` }); };
  const state = starting ? "Starting up…" : unavailable ? "No response" : humanise(entity?.state ?? "off");
  return <article className={`climate-card ${active ? "active" : "off"} ${starting ? "starting" : unavailable ? "unavailable" : ""}`}><button type="button" disabled={phase === "pending"} aria-busy={starting || phase === "pending"} aria-disabled={starting || unavailable || phase === "pending"} aria-pressed={active} aria-keyshortcuts="Shift+Enter" onPointerDown={startPress} onPointerUp={endPress} onPointerCancel={endPress} onPointerLeave={endPress} onKeyDown={(event) => { if (event.key === "Enter" && event.shiftKey) { event.preventDefault(); longPressed.current = true; onOpen(); } }} onClick={toggle} aria-label={`${active ? "Turn off" : "Turn on"} ${name}. ${state}. Current ${formatTemperature(current, unit)}. Target ${formatTemperature(target, unit)}. Long press for controls.`}><span className={`climate-icon ${starting ? "feedback-connecting" : phase !== "idle" ? `feedback-${phase}` : ""}`} aria-hidden="true">{createElement("ha-icon", { icon: climateEntityIcon(entity, registryIcon, unavailable || starting) })}</span><span className="climate-name"><strong>{name}</strong><small>{state}</small></span><span className="climate-readings"><span><small>Current</small><b>{formatTemperature(current, unit)}</b></span><span><small>Target</small><b>{formatTemperature(target, unit)}</b></span></span></button>{error && <span className="climate-error" role="alert">{error}</span>}</article>;
}

function ClimateDetails({ adapter, entityId, name, deviceIdentity, onClose }: { adapter: HomeOSAppProps["adapter"]; entityId: string; name: string; deviceIdentity?: string | undefined; onClose: () => void }) {
  const entity = adapter.getEntity(entityId);
  const unit = temperatureUnit(entity);
  const minimum = numberValue(entity?.attributes.min_temp) ?? 7;
  const maximum = numberValue(entity?.attributes.max_temp) ?? 35;
  const step = numberValue(entity?.attributes.target_temp_step) ?? (unit === "°F" ? 1 : 0.5);
  const liveTarget = numberValue(entity?.attributes.temperature);
  const [target, setTarget] = useState(() => alignStep(liveTarget ?? minimum, minimum, maximum, step));
  const mode = entity?.state ?? "off";
  const dragging = useRef(false);
  const dragGapLocked = useRef(false);
  const dragTarget = useRef(target);
  const { phase, error, run } = useConfirmedAction(adapter, entityId);
  const commitTemperature = (value: number) => { const next = alignStep(value, minimum, maximum, step); setTarget(next); void run({ request: { domain: "climate", service: "set_temperature", target: { entity_id: entityId }, data: { temperature: next } }, confirmed: (candidate) => { const actual = numberValue(candidate?.attributes.temperature); return actual !== undefined && Math.abs(actual - next) <= step / 2; }, timeoutMessage: "Home Assistant did not confirm the target temperature" }); };
  const pointerSample = (event: ReactPointerEvent<SVGSVGElement>) => { const bounds = event.currentTarget.getBoundingClientRect(); const x = (event.clientX - bounds.left) / bounds.width * 300; const y = (event.clientY - bounds.top) / bounds.height * 300; return climateArcSample(x, y, minimum, maximum, step); };
  const setClimateMode = (next: string) => { void run({ request: { domain: "climate", service: "set_hvac_mode", target: { entity_id: entityId }, data: { hvac_mode: next } }, confirmed: (candidate) => candidate?.state === next, timeoutMessage: "Home Assistant did not confirm the climate mode" }); };
  const powered = activeClimate(entity);
  const togglePower = () => { const next = powered ? "off" : "on"; void run({ request: { domain: "climate", service: `turn_${next}`, target: { entity_id: entityId } }, confirmed: (candidate) => next === "on" ? activeClimate(candidate) : candidate?.state === "off", timeoutMessage: `Home Assistant did not confirm ${next}` }); };
  const supportsTarget = resolveCapabilities(entity).includes("target_temperature");
  const modes = stringArray(entity?.attributes.hvac_modes).filter((value) => value !== "off");
  const fanModes = stringArray(entity?.attributes.fan_modes);
  const liveFanMode = typeof entity?.attributes.fan_mode === "string" ? entity.attributes.fan_mode : fanModes[0];
  const progress = maximum === minimum ? 0 : (target - minimum) / (maximum - minimum);
  const knob = climateArcPoint(climateArcAngle(progress));
  return <BottomSheet title={name} subtitle={deviceIdentity} onClose={onClose}><style>{styles}</style><div className="climate-details">
    <div className={`temperature-arc feedback-${phase}`}><svg viewBox="0 0 300 300" aria-hidden="true" className={supportsTarget ? "interactive" : ""} onPointerDown={(event) => { if (!supportsTarget || phase === "pending") return; const sample = pointerSample(event); dragging.current = true; dragGapLocked.current = sample.inGap; dragTarget.current = sample.value; event.currentTarget.setPointerCapture(event.pointerId); setTarget(sample.value); }} onPointerMove={(event) => { if (!dragging.current || dragGapLocked.current) return; const sample = pointerSample(event); if (sample.inGap) { dragGapLocked.current = true; return; } dragTarget.current = sample.value; setTarget(sample.value); }} onPointerUp={(event) => { if (!dragging.current) return; if (!dragGapLocked.current) { const sample = pointerSample(event); if (!sample.inGap) dragTarget.current = sample.value; } dragging.current = false; dragGapLocked.current = false; setTarget(dragTarget.current); commitTemperature(dragTarget.current); }} onPointerCancel={() => { dragging.current = false; dragGapLocked.current = false; setTarget(alignStep(liveTarget ?? minimum, minimum, maximum, step)); }}><defs><linearGradient id={`climate-gradient-${slug(entityId)}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0699ff"/><stop offset=".48" stopColor="#72e4ee"/><stop offset=".72" stopColor="#fff3b0"/><stop offset="1" stopColor="#d7c8ff"/></linearGradient></defs><path className="arc-track" d={climateArcPath}/><path className="arc-colour" d={climateArcPath} stroke={`url(#climate-gradient-${slug(entityId)})`}/><circle className="arc-knob-shadow" cx={knob.x} cy={knob.y} r="19"/><circle className="arc-knob" cx={knob.x} cy={knob.y} r="16"/></svg><div className="arc-value"><span>{mode === "off" ? "SET TO" : `${humanise(mode)} TO`}</span><strong>{formatTemperature(target, unit)}</strong><small className="arc-current">{createElement("ha-icon", { icon: "mdi:thermometer" })} Current {formatTemperature(numberValue(entity?.attributes.current_temperature), unit)}</small></div>{supportsTarget && <><input className="arc-accessible-range" aria-label={`${name} target temperature`} type="range" min={minimum} max={maximum} step={step} value={target} disabled={phase === "pending"} onChange={(event) => setTarget(Number(event.target.value))} onPointerUp={(event) => commitTemperature(Number(event.currentTarget.value))} onKeyUp={(event) => { if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Home", "End", "PageDown", "PageUp"].includes(event.key)) commitTemperature(Number(event.currentTarget.value)); }}/><button type="button" className="arc-step arc-minus" aria-label={`Decrease ${name} target temperature`} disabled={phase === "pending" || target <= minimum} onClick={() => commitTemperature(target - step)}>−</button><button type="button" className="arc-step arc-plus" aria-label={`Increase ${name} target temperature`} disabled={phase === "pending" || target >= maximum} onClick={() => commitTemperature(target + step)}>+</button></>}</div>
    {!supportsTarget && <p>This device does not expose a target temperature.</p>}
    <section className="climate-power"><span>{createElement("ha-icon", { icon: "mdi:power" })}<strong>Power</strong></span><button type="button" role="switch" aria-checked={powered} aria-label={`Turn ${powered ? "off" : "on"} ${name}`} disabled={phase === "pending"} onClick={togglePower}><span /></button></section>
    {modes.length > 0 ? <fieldset className="climate-modes"><legend>Mode</legend><div>{modes.map((value) => <button type="button" key={value} aria-label={`Set ${name} mode to ${humanise(value)}`} aria-pressed={mode === value} disabled={phase === "pending"} onClick={() => setClimateMode(value)}>{createElement("ha-icon", { icon: climateModeIcon(value) })}<span>{humanise(value)}</span></button>)}</div></fieldset> : <p className="climate-mode-readout">Mode <strong>{humanise(entity?.state ?? "off")}</strong></p>}
    {fanModes.length > 1 && <FanSpeedControl key={liveFanMode} adapter={adapter} entityId={entityId} name={name} modes={fanModes} currentMode={liveFanMode} />}
    {error && <span className="climate-error" role="alert">{error}</span>}
  </div></BottomSheet>;
}

function FanSpeedControl({ adapter, entityId, name, modes, currentMode }: { adapter: HomeOSAppProps["adapter"]; entityId: string; name: string; modes: string[]; currentMode?: string | undefined }) {
  const autoMode = modes.find((mode) => mode.toLocaleLowerCase() === "auto");
  const manualModes = modes.filter((mode) => mode !== autoMode);
  const automatic = currentMode === autoMode;
  const currentIndex = Math.max(0, manualModes.indexOf(currentMode ?? ""));
  const [index, setIndex] = useState(currentIndex);
  const { phase, error, run } = useConfirmedAction(adapter, entityId);
  const setFanMode = (next: string) => { void run({ request: { domain: "climate", service: "set_fan_mode", target: { entity_id: entityId }, data: { fan_mode: next } }, confirmed: (candidate) => candidate?.attributes.fan_mode === next, timeoutMessage: "Home Assistant did not confirm the fan speed" }); };
  const commit = (nextIndex: number) => { const next = manualModes[nextIndex]; if (!next) return; setIndex(nextIndex); setFanMode(next); };
  const toggleAuto = () => { const next = automatic ? manualModes[index] : autoMode; if (next) setFanMode(next); };
  const value = manualModes[index] ?? manualModes[0]!;
  const progress = manualModes.length > 1 ? index / (manualModes.length - 1) : 0;
  return <section className={`climate-fan ${automatic ? "automatic" : "manual"}`}><header className="climate-fan-header"><span className={`climate-fan-glyph feedback-${phase}`} aria-hidden="true">{createElement("ha-icon", { icon: "mdi:fan" })}</span><div className="climate-fan-copy"><strong>Fan speed</strong><output htmlFor={`${slug(entityId)}-fan-speed`}>{automatic ? "Automatic" : humanise(value)}</output></div>{autoMode && <div className="climate-fan-auto"><span>Auto</span><button type="button" role="switch" aria-checked={automatic} aria-label={`${name} automatic fan speed`} disabled={phase === "pending"} onClick={toggleAuto}><span /></button></div>}</header>{manualModes.length > 1 && <div className="climate-fan-slider" style={{ "--fan-progress": progress } as CSSProperties}><span className="climate-fan-fill" /><span className="climate-fan-stops" aria-hidden="true">{manualModes.map((mode, stop) => <i key={mode} className={stop <= index ? "active" : ""} style={{ left: `${stop / (manualModes.length - 1) * 100}%` }} />)}</span><input id={`${slug(entityId)}-fan-speed`} type="range" min="0" max={manualModes.length - 1} step="1" value={index} aria-label={`${name} fan speed`} aria-valuetext={humanise(value)} disabled={automatic || phase === "pending"} onChange={(event) => setIndex(Number(event.target.value))} onPointerUp={(event) => commit(Number(event.currentTarget.value))} onKeyUp={(event) => { if (isRangeCommitKey(event.key)) commit(Number(event.currentTarget.value)); }} /></div>}{error && <span className="climate-error" role="alert">{error}</span>}</section>;
}

function activeClimate(entity: HassEntity | undefined): boolean { return Boolean(entity && !["off", "unavailable", "unknown"].includes(entity.state)); }
function temperatureUnit(entity: HassEntity | undefined): string { return typeof entity?.attributes.temperature_unit === "string" ? entity.attributes.temperature_unit : typeof entity?.attributes.unit_of_measurement === "string" ? entity.attributes.unit_of_measurement : ""; }
function numberValue(value: unknown): number | undefined { return typeof value === "number" && Number.isFinite(value) ? value : undefined; }
function formatTemperature(value: number | undefined, unit: string): string { return value === undefined ? "—" : `${value}${unit}`; }
function alignStep(value: number, minimum: number, maximum: number, step: number): number { return Math.min(maximum, Math.max(minimum, Number((minimum + Math.round((value - minimum) / step) * step).toFixed(2)))); }
function humanise(value: string): string { return value.replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase()); }
function slug(value: string): string { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
function stringArray(value: unknown): string[] { return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []; }
function isRangeCommitKey(key: string): boolean { return ["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Home", "End", "PageDown", "PageUp"].includes(key); }
function climateModeIcon(mode: string): string { return ({ auto: "mdi:autorenew", cool: "mdi:snowflake", dry: "mdi:water-percent", fan_only: "mdi:fan", heat: "mdi:fire", heat_cool: "mdi:sun-snowflake-variant" } as Record<string, string>)[mode] ?? "mdi:thermostat"; }
function climateEntityIcon(entity: HassEntity | undefined, registryIcon: string | undefined, unavailable: boolean): string { const stateIcon = typeof entity?.attributes.icon === "string" ? entity.attributes.icon : undefined; if (registryIcon || stateIcon) return registryIcon ?? stateIcon!; const hvacModes = stringArray(entity?.attributes.hvac_modes); return hvacModes.some((mode) => ["cool", "dry", "fan_only"].includes(mode)) ? "mdi:air-conditioner" : unavailable ? "mdi:thermostat-off" : "mdi:thermostat"; }
