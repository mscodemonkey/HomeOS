/* eslint-disable react-refresh/only-export-components */
import { Component, useEffect, useState, type ComponentType, type ReactNode } from "react";
import type { HomeAssistantAdapter, LayoutPosition } from "../core/services/adapter";
import { resolveCapabilities } from "../core/capabilities/resolver";
import type { HassEntity } from "../types/home-assistant";

export interface WidgetProps { configuration: Record<string, unknown>; adapter: HomeAssistantAdapter; interactive: boolean; }
export interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  defaultSize: Pick<LayoutPosition, "width" | "height">;
  supportedSizes: Array<Pick<LayoutPosition, "width" | "height">>;
  defaultConfiguration: Record<string, unknown>;
  validateConfiguration: (configuration: Record<string, unknown>) => boolean;
  supportsEntity?: (entity: HassEntity) => boolean;
  component: ComponentType<WidgetProps>;
}

function ClockWidget({ configuration }: WidgetProps) {
  const showSeconds = configuration.showSeconds === true;
  const hour12 = configuration.hour12 !== false;
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), showSeconds ? 1_000 : 30_000);
    return () => window.clearInterval(timer);
  }, [showSeconds]);
  return <div className="clock-widget"><time dateTime={now.toISOString()}>{new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", second: showSeconds ? "2-digit" : undefined, hour12 }).format(now)}</time><span>{new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "short" }).format(now)}</span></div>;
}

function useWidgetAction(adapter: HomeAssistantAdapter) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const run = async (request: Parameters<HomeAssistantAdapter["callService"]>[0], success: string) => {
    if (pending) return;
    setPending(true); setMessage("");
    const result = await adapter.callService(request);
    setPending(false); setMessage(result.success ? success : result.error || "Action failed");
  };
  return { pending, message, run };
}

function configuredEntity(configuration: Record<string, unknown>, adapter: HomeAssistantAdapter) {
  const entityId = typeof configuration.entityId === "string" ? configuration.entityId : "";
  return { entityId, entity: adapter.getEntity(entityId), name: typeof configuration.name === "string" && configuration.name.trim() ? configuration.name.trim() : undefined };
}

function LightWidget({ configuration, adapter, interactive }: WidgetProps) {
  const { entityId, entity, name } = configuredEntity(configuration, adapter);
  const { pending, message, run } = useWidgetAction(adapter);
  const brightness = typeof entity?.attributes.brightness === "number" ? Math.round(entity.attributes.brightness / 2.55) : 0;
  const [selectedLevel, setSelectedLevel] = useState<number>();
  const level = selectedLevel ?? brightness;
  if (!entity) return <EntityStatus name={name || entityId || "Light"} state={entityId ? "Entity not found" : "Choose an entity"} error />;
  const unavailable = entity.state === "unavailable" || entity.state === "unknown";
  const supportsBrightness = resolveCapabilities(entity).includes("brightness");
  const disabled = !interactive || unavailable || pending;
  const toggle = () => void run({ domain: "light", service: entity.state === "on" ? "turn_off" : "turn_on", target: { entity_id: entityId } }, "Command sent");
  const setBrightness = () => void run({ domain: "light", service: "turn_on", target: { entity_id: entityId }, data: { brightness_pct: level } }, "Brightness sent");
  return <div className="control-widget light-widget"><div><strong>{name || friendlyName(entity)}</strong><span>{unavailable ? "Unavailable" : entity.state === "on" ? "On" : "Off"}</span></div><button type="button" aria-label={`${entity.state === "on" ? "Turn off" : "Turn on"} ${name || friendlyName(entity)}`} aria-pressed={entity.state === "on"} disabled={disabled} onClick={toggle}>{pending ? "…" : entity.state === "on" ? "On" : "Off"}</button>{supportsBrightness && <label>Brightness <input type="range" min="1" max="100" value={level || 1} disabled={disabled} aria-label={`${name || friendlyName(entity)} brightness`} onChange={(event) => setSelectedLevel(Number(event.target.value))} onPointerUp={setBrightness} onKeyUp={setBrightness} /><span>{level}%</span></label>}{message && <small role={message === "Action failed" ? "alert" : "status"}>{message}</small>}</div>;
}

function ClimateWidget({ configuration, adapter, interactive }: WidgetProps) {
  const { entityId, entity, name } = configuredEntity(configuration, adapter);
  const { pending, message, run } = useWidgetAction(adapter);
  if (!entity) return <EntityStatus name={name || entityId || "Climate"} state={entityId ? "Entity not found" : "Choose an entity"} error />;
  const unavailable = entity.state === "unavailable" || entity.state === "unknown";
  const current = numeric(entity.attributes.current_temperature);
  const target = numeric(entity.attributes.temperature);
  const min = numeric(entity.attributes.min_temp) ?? 7;
  const max = numeric(entity.attributes.max_temp) ?? 35;
  const step = numeric(entity.attributes.target_temp_step) ?? 0.5;
  const unit = typeof entity.attributes.temperature_unit === "string" ? entity.attributes.temperature_unit : "°";
  const change = (direction: -1 | 1) => {
    if (target === undefined) return;
    const temperature = Math.min(max, Math.max(min, Math.round((target + direction * step) / step) * step));
    void run({ domain: "climate", service: "set_temperature", target: { entity_id: entityId }, data: { temperature } }, "Temperature sent");
  };
  return <div className="control-widget climate-widget"><div><strong>{name || friendlyName(entity)}</strong><span>{unavailable ? "Unavailable" : entity.state}</span></div><div className="climate-readings"><span>Current <b>{current ?? "—"}{current !== undefined && unit}</b></span><span>Target <b>{target ?? "—"}{target !== undefined && unit}</b></span></div><div className="stepper" aria-label={`${name || friendlyName(entity)} target temperature`}><button type="button" aria-label="Decrease target temperature" disabled={!interactive || unavailable || pending || target === undefined || target <= min} onClick={() => change(-1)}>−</button><button type="button" aria-label="Increase target temperature" disabled={!interactive || unavailable || pending || target === undefined || target >= max} onClick={() => change(1)}>+</button></div>{message && <small role="status">{message}</small>}</div>;
}

function SceneWidget({ configuration, adapter, interactive }: WidgetProps) {
  const { entityId, entity, name } = configuredEntity(configuration, adapter);
  const { pending, message, run } = useWidgetAction(adapter);
  if (!entity) return <EntityStatus name={name || entityId || "Scene"} state={entityId ? "Entity not found" : "Choose an entity"} error />;
  const unavailable = entity.state === "unavailable" || entity.state === "unknown";
  return <div className="control-widget scene-widget"><div><strong>{name || friendlyName(entity)}</strong><span>{unavailable ? "Unavailable" : "Ready"}</span></div><button type="button" disabled={!interactive || unavailable || pending} onClick={() => void run({ domain: "scene", service: "turn_on", target: { entity_id: entityId } }, "Scene activated")}>{pending ? "Activating…" : "Activate"}</button>{message && <small role="status">{message}</small>}</div>;
}

function EntityStatus({ name, state, error = false }: { name: string; state: string; error?: boolean }) {
  return <div className={`entity-widget-state ${error ? "widget-error" : "unavailable"}`} role="status"><strong>{name}</strong><span>{state}</span></div>;
}

function numeric(value: unknown): number | undefined { return typeof value === "number" && Number.isFinite(value) ? value : undefined; }

function EntityValueWidget({ configuration, adapter }: WidgetProps) {
  const entityId = typeof configuration.entityId === "string" ? configuration.entityId : "";
  const entity = adapter.getEntity(entityId);
  const configuredName = typeof configuration.name === "string" ? configuration.name.trim() : "";
  if (!entity) return <div className="entity-widget-state widget-error" role="status"><strong>{configuredName || entityId || "Entity"}</strong><span>{entityId ? "Entity not found" : "Choose an entity"}</span></div>;
  const name = configuredName || friendlyName(entity);
  if (entity.state === "unavailable" || entity.state === "unknown") return <div className="entity-widget-state unavailable" role="status"><strong>{name}</strong><span>{entity.state === "unknown" ? "Unknown" : "Unavailable"}</span></div>;
  const unit = typeof entity.attributes.unit_of_measurement === "string" ? entity.attributes.unit_of_measurement : "";
  return <div className="entity-widget-state"><strong>{name}</strong><span className="entity-widget-value">{entity.state}{unit && <small> {unit}</small>}</span></div>;
}

function friendlyName(entity: HassEntity): string {
  return typeof entity.attributes.friendly_name === "string" ? entity.attributes.friendly_name : entity.entity_id;
}

function entityConfiguration(configuration: Record<string, unknown>): boolean {
  return typeof configuration.entityId === "string" && (!configuration.entityId || configuration.entityId.includes(".")) && typeof configuration.name === "string" && configuration.name.length <= 80;
}

const entitySizes = [{ width: 2, height: 1 }, { width: 2, height: 2 }] as const;

export const widgetRegistry: WidgetDefinition[] = [{
  id: "clock",
  name: "Clock",
  description: "Local time and date",
  icon: "◷",
  defaultSize: { width: 2, height: 1 },
  supportedSizes: [{ width: 2, height: 1 }, { width: 2, height: 2 }, { width: 4, height: 1 }],
  defaultConfiguration: { showSeconds: false, hour12: true },
  validateConfiguration: (configuration) => typeof configuration.showSeconds === "boolean" && typeof configuration.hour12 === "boolean",
  component: ClockWidget,
}, {
  id: "light",
  name: "Light",
  description: "Toggle and brightness",
  icon: "◌",
  defaultSize: { width: 2, height: 2 },
  supportedSizes: [{ width: 2, height: 1 }, { width: 2, height: 2 }, { width: 4, height: 2 }],
  defaultConfiguration: { entityId: "", name: "" },
  validateConfiguration: entityConfiguration,
  supportsEntity: (entity) => entity.entity_id.startsWith("light."),
  component: LightWidget,
}, {
  id: "climate",
  name: "Climate",
  description: "Temperature and target",
  icon: "◐",
  defaultSize: { width: 2, height: 2 },
  supportedSizes: [{ width: 2, height: 2 }, { width: 4, height: 2 }],
  defaultConfiguration: { entityId: "", name: "" },
  validateConfiguration: entityConfiguration,
  supportsEntity: (entity) => entity.entity_id.startsWith("climate."),
  component: ClimateWidget,
}, {
  id: "scene",
  name: "Scene",
  description: "Activate a scene",
  icon: "▶",
  defaultSize: { width: 2, height: 1 },
  supportedSizes: [{ width: 2, height: 1 }, { width: 2, height: 2 }],
  defaultConfiguration: { entityId: "", name: "" },
  validateConfiguration: entityConfiguration,
  supportsEntity: (entity) => entity.entity_id.startsWith("scene."),
  component: SceneWidget,
}, {
  id: "sensor",
  name: "Sensor",
  description: "Live sensor reading",
  icon: "◉",
  defaultSize: { width: 2, height: 1 },
  supportedSizes: [...entitySizes],
  defaultConfiguration: { entityId: "", name: "" },
  validateConfiguration: entityConfiguration,
  supportsEntity: (entity) => entity.entity_id.startsWith("sensor.") || entity.entity_id.startsWith("binary_sensor."),
  component: EntityValueWidget,
}, {
  id: "battery",
  name: "Battery",
  description: "Battery level and status",
  icon: "▰",
  defaultSize: { width: 2, height: 1 },
  supportedSizes: [...entitySizes],
  defaultConfiguration: { entityId: "", name: "" },
  validateConfiguration: entityConfiguration,
  supportsEntity: (entity) => entity.attributes.device_class === "battery",
  component: EntityValueWidget,
}, {
  id: "generic",
  name: "Generic Entity",
  description: "State from any entity",
  icon: "◇",
  defaultSize: { width: 2, height: 1 },
  supportedSizes: [...entitySizes],
  defaultConfiguration: { entityId: "", name: "" },
  validateConfiguration: entityConfiguration,
  supportsEntity: () => true,
  component: EntityValueWidget,
}];

export function getWidgetDefinition(widgetType: string): WidgetDefinition | undefined {
  return widgetRegistry.find((definition) => definition.id === widgetType);
}

export class WidgetErrorBoundary extends Component<{ name: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { /* Isolate the failed widget without transmitting diagnostics. */ }
  render() { return this.state.failed ? <div className="widget-error" role="alert">{this.props.name} could not be displayed.</div> : this.props.children; }
}
