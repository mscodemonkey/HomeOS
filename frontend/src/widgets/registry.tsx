/* eslint-disable react-refresh/only-export-components */
import { Component, useEffect, useState, type ComponentType, type ReactNode } from "react";
import type { HomeAssistantAdapter, LayoutPosition } from "../core/services/adapter";
import type { HassEntity } from "../types/home-assistant";

export interface WidgetProps { configuration: Record<string, unknown>; adapter: HomeAssistantAdapter; }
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
