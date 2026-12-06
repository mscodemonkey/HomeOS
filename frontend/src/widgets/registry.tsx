/* eslint-disable react-refresh/only-export-components */
import { Component, useEffect, useState, type ComponentType, type ReactNode } from "react";
import type { LayoutPosition } from "../core/services/adapter";

export interface WidgetProps { configuration: Record<string, unknown>; }
export interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  defaultSize: Pick<LayoutPosition, "width" | "height">;
  supportedSizes: Array<Pick<LayoutPosition, "width" | "height">>;
  defaultConfiguration: Record<string, unknown>;
  validateConfiguration: (configuration: Record<string, unknown>) => boolean;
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
