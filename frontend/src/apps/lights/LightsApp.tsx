import { createElement, useEffect, useMemo, useRef, useState } from "react";
import { AppFrame, EmptyState, ErrorState } from "../../components/AppFrame";
import { BottomSheet } from "../../components/BottomSheet";
import { resolveCapabilities } from "../../core/capabilities/resolver";
import type { ConfigurationEnvelope, HomeAssistantAdapter } from "../../core/services/adapter";
import type { RegistrySnapshot } from "../../types/home-assistant";
import { resolveAppEntities } from "../shared/resolve-app-entities";
import baseStyles from "./lights-app.css?inline";
import detailStyles from "./light-details.css?inline";
import pillStateStyles from "./light-pill-states.css?inline";

const styles = `${baseStyles}\n${pillStateStyles}`;

export function LightsApp({ adapter, onBack, onManage }: { adapter: HomeAssistantAdapter; onBack: () => void; onManage: () => void }) {
  const [, refresh] = useState(0);
  const [registries, setRegistries] = useState<RegistrySnapshot>();
  const [configuration, setConfiguration] = useState<ConfigurationEnvelope>();
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState<Record<string, LightFeedback>>({});
  const [startupGrace, setStartupGrace] = useState(true);
  const feedbackTimers = useRef(new Map<string, number>());
  const [selectedId, setSelectedId] = useState<string>();
  useEffect(() => adapter.subscribe(() => { refresh((value) => value + 1); setFeedback((current) => { let changed = false; const next = { ...current }; for (const [entityId, value] of Object.entries(current)) { if (value.phase === "pending" && adapter.getEntity(entityId)?.state === value.targetState) { const timer = feedbackTimers.current.get(entityId); if (timer) window.clearTimeout(timer); feedbackTimers.current.delete(entityId); delete next[entityId]; changed = true; } } return changed ? next : current; }); }), [adapter]);
  useEffect(() => () => { for (const timer of feedbackTimers.current.values()) window.clearTimeout(timer); }, []);
  useEffect(() => { Promise.all([adapter.getRegistries(), adapter.getConfiguration()]).then(([nextRegistries, nextConfiguration]) => { setRegistries(nextRegistries); setConfiguration(nextConfiguration); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason))); }, [adapter]);
  const profile = configuration?.configuration.profiles[configuration.configuration.activeProfileId];
  const entities = useMemo(() => registries && profile ? resolveAppEntities("lights", ["light"], registries, profile, adapter) : [], [adapter, profile, registries]);
  const rooms = useMemo(() => groupByRoom(entities), [entities]);
  const unresolvedCount = entities.filter(({ registry }) => { const state = adapter.getEntity(registry.entity_id)?.state; return !state || state === "unavailable" || state === "unknown"; }).length;
  const recovering = startupGrace && entities.length > 0 && unresolvedCount / entities.length >= 0.6;
  useEffect(() => { const timer = window.setTimeout(() => setStartupGrace(false), 30_000); return () => window.clearTimeout(timer); }, []);
  const onCount = entities.filter(({ registry }) => adapter.getEntity(registry.entity_id)?.state === "on").length;
  const clearFeedback = (entityId: string) => { const timer = feedbackTimers.current.get(entityId); if (timer) window.clearTimeout(timer); feedbackTimers.current.delete(entityId); setFeedback((current) => { const next = { ...current }; delete next[entityId]; return next; }); };
  const showError = (entityId: string, targetState: "on" | "off", error: string) => { const existing = feedbackTimers.current.get(entityId); if (existing) window.clearTimeout(existing); setFeedback((current) => ({ ...current, [entityId]: { phase: "error", targetState, error } })); feedbackTimers.current.set(entityId, window.setTimeout(() => { feedbackTimers.current.delete(entityId); setFeedback((current) => { const next = { ...current }; delete next[entityId]; return next; }); }, 950)); };
  const reconcileOrError = async (entityId: string, targetState: "on" | "off") => { try { const entity = await adapter.refreshEntity(entityId); if (entity?.state === targetState) { clearFeedback(entityId); return; } showError(entityId, targetState, "Home Assistant did not confirm the new state"); } catch { showError(entityId, targetState, "Could not verify the new state with Home Assistant"); } };
  const toggle = async (entityId: string, turnOn: boolean) => {
    const targetState = turnOn ? "on" : "off";
    const existing = feedbackTimers.current.get(entityId); if (existing) window.clearTimeout(existing);
    setFeedback((current) => ({ ...current, [entityId]: { phase: "pending", targetState } }));
    feedbackTimers.current.set(entityId, window.setTimeout(() => void reconcileOrError(entityId, targetState), 10_000));
    const result = await adapter.callService({ domain: "light", service: turnOn ? "turn_on" : "turn_off", target: { entity_id: entityId } });
    if (!result.success) showError(entityId, targetState, result.error ?? "Action failed");
  };
  const selected = entities.find(({ registry }) => registry.entity_id === selectedId);
  return <AppFrame title="Lights" subtitle={`${onCount} of ${entities.length} on`} onBack={onBack} actions={<button type="button" onClick={onManage}>Manage devices</button>}><style>{styles}</style>{error ? <ErrorState>{error}</ErrorState> : !registries || !configuration ? <p className="app-loading" role="status">Loading lights…</p> : entities.length === 0 ? <EmptyState title="No lights included">Add compatible lights from Devices or change the Lights inclusion policy.</EmptyState> : <div className="room-sections">{[...rooms.entries()].map(([room, items]) => <section key={room} className="room-section" aria-labelledby={`room-${slug(room)}`}><header><h2 id={`room-${slug(room)}`}>{room}</h2><span>{items.filter(({ registry }) => adapter.getEntity(registry.entity_id)?.state === "on").length} on</span></header><div className="device-grid">{items.map(({ registry, displayName }) => <LightPill key={registry.entity_id} adapter={adapter} entityId={registry.entity_id} registryIcon={registry.icon ?? undefined} name={displayName} recovering={recovering} feedback={feedback[registry.entity_id]} onToggle={(turnOn) => void toggle(registry.entity_id, turnOn)} onDetails={() => setSelectedId(registry.entity_id)} />)}</div></section>)}</div>}{selected && <LightDetails adapter={adapter} entityId={selected.registry.entity_id} name={selected.displayName} onClose={() => setSelectedId(undefined)} />}</AppFrame>;
}

type LightFeedback = { phase: "pending" | "error"; targetState: "on" | "off"; error?: string };

function LightPill({ adapter, entityId, registryIcon, name, recovering, feedback, onToggle, onDetails }: { adapter: HomeAssistantAdapter; entityId: string; registryIcon: string | undefined; name: string; recovering: boolean; feedback: LightFeedback | undefined; onToggle: (turnOn: boolean) => void; onDetails: () => void }) {
  const entity = adapter.getEntity(entityId);
  const unresolved = !entity || ["unavailable", "unknown"].includes(entity.state);
  const initialising = recovering && unresolved;
  const unavailable = unresolved && !initialising;
  const isOn = entity?.state === "on";
  const brightness = typeof entity?.attributes.brightness === "number" ? Math.round(entity.attributes.brightness / 2.55) : undefined;
  const assignedIcon = typeof entity?.attributes.icon === "string" ? entity.attributes.icon : registryIcon ?? "mdi:lightbulb";
  const presentationIcon = initialising || unavailable ? "mdi:lightbulb-outline" : assignedIcon;
  const timer = useRef<number | undefined>(undefined);
  const longPressed = useRef(false);
  const startPress = () => { longPressed.current = false; timer.current = window.setTimeout(() => { longPressed.current = true; onDetails(); }, 550); };
  const endPress = () => { if (timer.current) window.clearTimeout(timer.current); };
  const pending = feedback?.phase === "pending";
  const activate = () => { if (longPressed.current) { longPressed.current = false; return; } if (!initialising && !unavailable && !pending) onToggle(!isOn); };
  const stateText = initialising ? "Connecting…" : unavailable ? "No response" : isOn && brightness !== undefined ? `${brightness}%` : isOn ? "On" : "Off";
  return <article className={`light-pill ${isOn ? "on" : "off"} ${initialising ? "initialising" : unavailable ? "unavailable" : ""}`}><button type="button" className="light-pill-button" aria-label={`${isOn ? "Turn off" : "Turn on"} ${name}. ${stateText}.${pending ? " Waiting for confirmation." : feedback?.phase === "error" ? ` ${feedback.error}.` : ""} Long press for controls.`} aria-busy={initialising || pending} aria-disabled={initialising || unavailable || pending} aria-keyshortcuts="Shift+Enter" aria-pressed={isOn} disabled={pending} onPointerDown={startPress} onPointerUp={endPress} onPointerCancel={endPress} onPointerLeave={endPress} onKeyDown={(event) => { if (event.key === "Enter" && event.shiftKey) { event.preventDefault(); longPressed.current = true; onDetails(); } }} onClick={activate}><span className={`light-state-icon ${initialising ? "feedback-connecting" : feedback ? `feedback-${feedback.phase}` : ""}`} aria-hidden="true">{createElement("ha-icon", { icon: presentationIcon })}</span><span className="light-copy"><strong>{name}</strong><small>{stateText}</small></span></button>{feedback?.phase === "error" && <span className="light-feedback-a11y" role="alert">{feedback.error}</span>}</article>;
}

type DetailControl = "power" | "brightness" | "temperature" | "colour" | "effect";
type DetailTarget = { kind: DetailControl; value: number | string };
type DetailFeedback = { phase: "pending" | "error"; error?: string };

const colourPresets = ["#ffe0c2", "#ffbf78", "#ff9f43", "#7547f5"];

function LightDetails({ adapter, entityId, name, onClose }: { adapter: HomeAssistantAdapter; entityId: string; name: string; onClose: () => void }) {
  const entity = adapter.getEntity(entityId);
  const capabilities = resolveCapabilities(entity);
  const [brightness, setBrightness] = useState(() => typeof entity?.attributes.brightness === "number" ? Math.max(1, Math.round(entity.attributes.brightness / 2.55)) : 100);
  const minimumKelvin = numberAttribute(entity?.attributes.min_color_temp_kelvin, 2000);
  const maximumKelvin = numberAttribute(entity?.attributes.max_color_temp_kelvin, 6500);
  const [kelvin, setKelvin] = useState(() => normaliseStep(numberAttribute(entity?.attributes.color_temp_kelvin, Math.round((minimumKelvin + maximumKelvin) / 2)), minimumKelvin, maximumKelvin, 50));
  const [colour, setColour] = useState(() => rgbToHex(entity?.attributes.rgb_color));
  const [effect, setEffect] = useState(() => typeof entity?.attributes.effect === "string" ? entity.attributes.effect : "");
  const [feedback, setFeedback] = useState<Partial<Record<DetailControl, DetailFeedback>>>({});
  const targets = useRef(new Map<DetailControl, DetailTarget>());
  const timers = useRef(new Map<DetailControl, number>());

  const clearControl = (control: DetailControl) => { const timer = timers.current.get(control); if (timer) window.clearTimeout(timer); timers.current.delete(control); targets.current.delete(control); setFeedback((current) => { const next = { ...current }; delete next[control]; return next; }); };
  const showControlError = (control: DetailControl, error: string) => { const timer = timers.current.get(control); if (timer) window.clearTimeout(timer); targets.current.delete(control); setFeedback((current) => ({ ...current, [control]: { phase: "error", error } })); timers.current.set(control, window.setTimeout(() => clearControl(control), 950)); };
  const reconcileControlOrError = async (control: DetailControl, target: DetailTarget) => { try { const entity = await adapter.refreshEntity(entityId); if (detailTargetMatches(entity, target)) { clearControl(control); return; } showControlError(control, "Home Assistant did not confirm the change"); } catch { showControlError(control, "Could not verify the change with Home Assistant"); } };

  useEffect(() => adapter.subscribe(() => { for (const [control, target] of targets.current) { if (!detailTargetMatches(adapter.getEntity(entityId), target)) continue; const timer = timers.current.get(control); if (timer) window.clearTimeout(timer); timers.current.delete(control); targets.current.delete(control); setFeedback((current) => { const next = { ...current }; delete next[control]; return next; }); } }), [adapter, entityId]);
  useEffect(() => () => { for (const timer of timers.current.values()) window.clearTimeout(timer); }, []);

  const run = async (control: DetailControl, data: Record<string, unknown>, target: DetailTarget, service = "turn_on") => {
    if (feedback[control]?.phase === "pending") return;
    const existing = timers.current.get(control); if (existing) window.clearTimeout(existing);
    targets.current.set(control, target);
    setFeedback((current) => ({ ...current, [control]: { phase: "pending" } }));
    timers.current.set(control, window.setTimeout(() => void reconcileControlOrError(control, target), 10_000));
    const result = await adapter.callService({ domain: "light", service, target: { entity_id: entityId }, data });
    if (!result.success) showControlError(control, result.error ?? "Action failed");
  };
  const commitBrightness = () => void run("brightness", { brightness_pct: brightness }, { kind: "brightness", value: brightness });
  const commitTemperature = () => void run("temperature", { color_temp_kelvin: kelvin }, { kind: "temperature", value: kelvin });
  const chooseColour = (value: string) => { setColour(value); void run("colour", { rgb_color: hexToRgb(value) }, { kind: "colour", value }); };
  const chooseEffect = (value: string) => { setEffect(value); if (value) void run("effect", { effect: value }, { kind: "effect", value }); };
  const isOn = entity?.state === "on";
  const togglePower = () => { const targetState = isOn ? "off" : "on"; void run("power", {}, { kind: "power", value: targetState }, `turn_${targetState}`); };
  const effects = Array.isArray(entity?.attributes.effect_list) ? entity.attributes.effect_list.filter((value): value is string => typeof value === "string") : [];
  const controlClass = (control: DetailControl) => `detail-glyph ${feedback[control] ? `feedback-${feedback[control]!.phase}` : ""}`;
  const pending = (control: DetailControl) => feedback[control]?.phase === "pending";
  const error = Object.values(feedback).find((value) => value?.phase === "error")?.error;
  const id = slug(entityId);

  return <BottomSheet title={name} onClose={onClose}><style>{detailStyles}</style><div className="light-detail-controls">
    <section className="light-control-row power-control" aria-labelledby={`${id}-power-label`}><span className={controlClass("power")} aria-hidden="true">{createElement("ha-icon", { icon: "mdi:power" })}</span><span id={`${id}-power-label`} className="control-label">Power</span><button type="button" className="power-toggle" role="switch" aria-checked={isOn} aria-label={`Turn ${isOn ? "off" : "on"} ${name}`} disabled={pending("power")} onClick={togglePower}><span /></button></section>
    {capabilities.includes("brightness") && <section className="light-control-row" aria-labelledby={`${id}-brightness-label`}><span className={controlClass("brightness")} aria-hidden="true">{createElement("ha-icon", { icon: "mdi:brightness-6" })}</span><label id={`${id}-brightness-label`} htmlFor={`${id}-brightness`}>Brightness</label><output>{brightness}%</output><input id={`${id}-brightness`} aria-label={`${name} brightness`} type="range" min="1" max="100" value={brightness} disabled={pending("brightness")} onChange={(event) => setBrightness(Number(event.target.value))} onPointerUp={commitBrightness} onKeyUp={(event) => { if (isRangeCommitKey(event.key)) commitBrightness(); }} /></section>}
    {capabilities.includes("colour_temperature") && <section className="light-control-row" aria-labelledby={`${id}-temperature-label`}><span className={controlClass("temperature")} aria-hidden="true">{createElement("ha-icon", { icon: "mdi:thermometer" })}</span><label id={`${id}-temperature-label`} htmlFor={`${id}-temperature`}>Colour temperature</label><output>{kelvin} K</output><input id={`${id}-temperature`} aria-label={`${name} colour temperature`} type="range" min={minimumKelvin} max={maximumKelvin} step="50" value={kelvin} disabled={pending("temperature")} onChange={(event) => setKelvin(Number(event.target.value))} onPointerUp={commitTemperature} onKeyUp={(event) => { if (isRangeCommitKey(event.key)) commitTemperature(); }} /></section>}
    {capabilities.includes("colour") && <section className="light-control-row colour-control" aria-labelledby={`${id}-colour-label`}><span className={controlClass("colour")} aria-hidden="true">{createElement("ha-icon", { icon: "mdi:palette" })}</span><span id={`${id}-colour-label`} className="control-label">Colour</span><div className="colour-choices">{colourPresets.map((value) => <button type="button" key={value} className="colour-swatch" style={{ background: value }} aria-label={`Set ${name} colour to ${value}`} aria-pressed={colour.toLowerCase() === value} disabled={pending("colour")} onClick={() => chooseColour(value)} />)}<label className="custom-colour" aria-label={`Choose custom colour for ${name}`}><input aria-label={`${name} colour`} type="color" value={colour} disabled={pending("colour")} onChange={(event) => chooseColour(event.target.value)} /><span style={{ background: colour }} /></label></div></section>}
    {capabilities.includes("effects") && <section className="light-control-row" aria-labelledby={`${id}-effect-label`}><span className={controlClass("effect")} aria-hidden="true">{createElement("ha-icon", { icon: "mdi:creation" })}</span><label id={`${id}-effect-label`} htmlFor={`${id}-effect`}>Effect</label><span className="select-wrap"><select id={`${id}-effect`} aria-label={`${name} effect`} value={effect} disabled={pending("effect")} onChange={(event) => chooseEffect(event.target.value)}><option value="">Choose effect…</option>{effects.map((value) => <option key={value}>{value}</option>)}</select></span></section>}
    {capabilities.length === 1 && <p>This light supports on/off only.</p>}
    {error && <span className="light-feedback-a11y" role="alert">{error}</span>}
  </div></BottomSheet>;
}

function slug(value: string): string { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
function groupByRoom<T extends { areaName: string }>(items: T[]): Map<string, T[]> { const groups = new Map<string, T[]>(); for (const item of items) groups.set(item.areaName, [...(groups.get(item.areaName) ?? []), item]); return groups; }
function numberAttribute(value: unknown, fallback: number): number { return typeof value === "number" ? value : fallback; }
function normaliseStep(value: number, minimum: number, maximum: number, step: number): number { return Math.min(maximum, Math.max(minimum, minimum + Math.round((value - minimum) / step) * step)); }
function rgbToHex(value: unknown): string { if (!Array.isArray(value) || value.length < 3 || !value.slice(0, 3).every((item) => typeof item === "number")) return "#ffffff"; return `#${value.slice(0, 3).map((item) => Math.max(0, Math.min(255, Math.round(item as number))).toString(16).padStart(2, "0")).join("")}`; }
function hexToRgb(value: string): number[] { return [1, 3, 5].map((index) => Number.parseInt(value.slice(index, index + 2), 16)); }
function isRangeCommitKey(key: string): boolean { return ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(key); }
function detailTargetMatches(entity: ReturnType<HomeAssistantAdapter["getEntity"]>, target: DetailTarget): boolean {
  if (!entity) return false;
  if (target.kind === "power") return entity.state === target.value;
  if (target.kind === "brightness") return typeof entity.attributes.brightness === "number" && Math.abs(entity.attributes.brightness / 2.55 - Number(target.value)) <= 1;
  if (target.kind === "temperature") return typeof entity.attributes.color_temp_kelvin === "number" && Math.abs(entity.attributes.color_temp_kelvin - Number(target.value)) <= 50;
  if (target.kind === "colour") return rgbToHex(entity.attributes.rgb_color).toLowerCase() === String(target.value).toLowerCase();
  return entity.attributes.effect === target.value;
}
