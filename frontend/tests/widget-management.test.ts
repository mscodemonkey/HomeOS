import { describe, expect, it } from "vitest";
import type { HomeScreenConfiguration, HomeScreenItem } from "../src/core/services/adapter";
import { getWidgetDefinition } from "../src/widgets/registry";
import { addWidget, configureWidget, removeWidget, resizeWidget } from "../src/widgets/widget-management";

const app = (id: string, x: number, y: number): HomeScreenItem => ({ id, type: "app", appId: id, position: { x, y, width: 1, height: 1 } });
const initial = (): HomeScreenConfiguration => ({ pages: [{ id: "main", name: "Home", items: [app("a", 0, 0), app("b", 1, 0)] }], dock: [] });

describe("widget instance management", () => {
  const clock = getWidgetDefinition("clock")!;

  it("creates independent instances with stable IDs and default configuration", () => {
    const first = addWidget(initial(), "main", "clock-one", clock, 4);
    const second = addWidget(first, "main", "clock-two", clock, 4);
    const widgets = second.pages[0]!.items.filter((item) => item.type === "widget");
    expect(widgets.map((item) => item.id)).toEqual(["clock-one", "clock-two"]);
    expect(widgets[0]).toMatchObject({ widgetType: "clock", configuration: { showSeconds: false, hour12: true } });
    expect(widgets[0]!.position).not.toEqual(widgets[1]!.position);
  });

  it("validates configuration and supported collision-safe sizes", () => {
    const added = addWidget(initial(), "main", "clock-one", clock, 4);
    const configured = configureWidget(added, "main", "clock-one", { showSeconds: true, hour12: false }, clock);
    expect(configured.pages[0]!.items.find((item) => item.id === "clock-one")).toMatchObject({ configuration: { showSeconds: true, hour12: false } });
    expect(configureWidget(configured, "main", "clock-one", { showSeconds: "yes" }, clock)).toBe(configured);
    const resized = resizeWidget(configured, "main", "clock-one", 2, 2, clock, 4);
    expect(resized.pages[0]!.items.find((item) => item.id === "clock-one")?.position).toMatchObject({ width: 2, height: 2 });
    expect(resizeWidget(resized, "main", "clock-one", 3, 3, clock, 4)).toBe(resized);
  });

  it("removes only the selected widget instance", () => {
    const first = addWidget(initial(), "main", "clock-one", clock, 4);
    const second = addWidget(first, "main", "clock-two", clock, 4);
    const removed = removeWidget(second, "main", "clock-one");
    expect(removed.pages[0]!.items.some((item) => item.id === "clock-one")).toBe(false);
    expect(removed.pages[0]!.items.some((item) => item.id === "clock-two")).toBe(true);
  });
});
