import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MockHomeAssistantAdapter } from "../src/mock/mock-adapter";
import { HomeOSShell } from "../src/shell/HomeOSShell";

describe("HomeOSShell", () => {
  it("renders a navigable mock shell from the app registry", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    expect(await screen.findByRole("heading", { name: "Good evening" })).toBeVisible();
    expect(await screen.findByRole("button", { name: /Lights:/ })).toBeVisible();
    fireEvent.click(screen.getAllByRole("button", { name: /Settings/ })[0]!);
    expect(screen.getByRole("heading", { name: "Settings" })).toBeVisible();
  });

  it("supports explicit theme and glass quality controls", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getAllByRole("button", { name: /Settings/ })[0]!);
    fireEvent.click(screen.getByRole("button", { name: "dark" }));
    fireEvent.click(screen.getByRole("button", { name: "opaque" }));
    expect(document.documentElement.dataset.homeosTheme).toBe("dark");
    expect(document.documentElement.dataset.homeosGlass).toBe("opaque");
    expect(document.querySelector(".homeos-shell")).toHaveAttribute("data-homeos-theme", "dark");
    expect(document.querySelector(".homeos-shell")).toHaveAttribute("data-homeos-glass", "opaque");
  });

  it("keeps Phase 0 diagnostics reachable from settings", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getAllByRole("button", { name: /Settings/ })[0]!);
    fireEvent.click(screen.getByRole("button", { name: /Open diagnostics/ }));
    expect(screen.getByRole("heading", { name: "Technical validation" })).toBeVisible();
    expect(container.querySelector("style")).toBeInTheDocument();
  });

  it("supports entity exclusion and revision-safe saving", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getByRole("button", { name: /Manage entities/ }));
    expect(container.querySelector("style")).toBeInTheDocument();
    const included = await screen.findAllByRole("button", { name: "Included" });
    fireEvent.click(included[0]!);
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByText("Saved revision 1.")).toBeVisible();
    expect(container.querySelector('style[data-homeos-styles="entity-manager"]')).toBeInTheDocument();
  });

  it("supports the full virtual-group lifecycle", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getByRole("button", { name: /Manage entities/ }));
    const name = await screen.findByRole("textbox", { name: "New group name" });
    fireEvent.change(name, { target: { value: "Evening" } });
    fireEvent.click(screen.getByRole("button", { name: "Add group" }));
    fireEvent.click(screen.getByText("Evening"));
    const rename = screen.getByRole("textbox", { name: "Name for Evening" });
    fireEvent.change(rename, { target: { value: "Night" } });
    expect(screen.getByText("Night")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Delete group" }));
    expect(screen.queryByText("Night")).not.toBeInTheDocument();
  });

  it("reorders adjacent unconfigured entities without skipping a neighbour", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getByRole("button", { name: /Manage entities/ }));
    const firstDown = (await screen.findAllByRole("button", { name: /Move .* down/ }))[0]!;
    const before = screen.getAllByRole("article").map((row) => row.textContent);
    fireEvent.click(firstDown);
    const after = screen.getAllByRole("article").map((row) => row.textContent);
    expect(after[0]).toBe(before[1]);
    expect(after[1]).toBe(before[0]);
  });

  it("edits, undoes and saves the recommended home layout", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    expect(await screen.findByText("Recommended layout ready to save.")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Move Sensors down" }));
    expect(screen.getByRole("button", { name: "Undo" })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    fireEvent.click(screen.getByRole("button", { name: "Save layout" }));
    expect(await screen.findByText("Layout saved at revision 1.")).toBeVisible();
  });

  it("supports pointer drag placement and keeps undo available", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    const grid = container.querySelector(".home-grid")!;
    Object.defineProperty(grid, "getBoundingClientRect", { value: () => ({ left: 0, top: 0, width: 800, height: 500, right: 800, bottom: 500, x: 0, y: 0, toJSON: () => ({}) }) });
    const sensors = screen.getByRole("button", { name: /Sensors:/ }).closest(".home-launcher")!;
    fireEvent.pointerDown(sensors, { pointerId: 1, clientX: 10, clientY: 10 });
    fireEvent.pointerMove(sensors, { pointerId: 1, clientX: 650, clientY: 150 });
    fireEvent.pointerUp(sensors, { pointerId: 1, clientX: 650, clientY: 150 });
    expect(screen.getByText("Layout changed. Save to keep it.")).toBeVisible();
    expect(screen.getByRole("button", { name: "Undo" })).toBeEnabled();
  });

  it("creates, renames and moves a launcher between home-screen pages", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByRole("textbox", { name: "New page name" }), { target: { value: "Upstairs" } });
    fireEvent.click(screen.getByRole("button", { name: "Add page" }));
    expect(screen.getByRole("tab", { name: "Upstairs" })).toHaveAttribute("aria-selected", "true");
    fireEvent.change(screen.getByRole("textbox", { name: "Current page name" }), { target: { value: "Bedrooms" } });
    fireEvent.click(screen.getByRole("button", { name: "Rename" }));
    fireEvent.click(screen.getByRole("tab", { name: "Home" }));
    const move = screen.getByRole("combobox", { name: "Move Sensors to page" }) as HTMLSelectElement;
    const bedroomsId = [...move.options].find((option) => option.text === "Bedrooms")!.value;
    fireEvent.change(move, { target: { value: bedroomsId } });
    expect(screen.queryByRole("button", { name: /Sensors:/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Bedrooms" }));
    expect(screen.getByRole("button", { name: /Sensors:/ })).toBeVisible();
  });

  it("creates, edits and deletes a non-destructive app folder", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByRole("textbox", { name: "New folder name" }), { target: { value: "Monitoring" } });
    fireEvent.click(screen.getByRole("checkbox", { name: "Sensors" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Cameras" }));
    fireEvent.click(screen.getByRole("button", { name: "Add folder" }));
    expect(screen.getByRole("button", { name: "Monitoring folder, 2 apps" })).toBeVisible();
    fireEvent.change(screen.getByRole("textbox", { name: "Name for Monitoring folder" }), { target: { value: "Status" } });
    fireEvent.click(screen.getByRole("button", { name: "Rename folder" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete folder" }));
    expect(screen.getByRole("button", { name: /Sensors:/ })).toBeVisible();
    expect(screen.getByRole("button", { name: /Cameras:/ })).toBeVisible();
  });

  it("adds, configures, resizes and removes an independent clock widget", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: /ClockLocal time and date/ }));
    expect(screen.getByRole("button", { name: "Configure Clock" })).toBeVisible();
    fireEvent.click(screen.getByRole("checkbox", { name: "Show seconds" }));
    fireEvent.click(screen.getByRole("button", { name: "2 × 2" }));
    expect(screen.getByRole("button", { name: "2 × 2" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Remove widget" }));
    expect(screen.queryByRole("button", { name: "Configure Clock" })).not.toBeInTheDocument();
  });

  it("injects home-screen and widget styles into the custom-panel document", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    expect(container.querySelector('style[data-homeos-styles="home-screen"]')).toBeInTheDocument();
  });

  it("configures capability-filtered sensor and battery widgets with live values", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: /SensorLive sensor reading/ }));
    const sensorPicker = screen.getByRole("combobox", { name: "Sensor entity" });
    expect(screen.getByRole("option", { name: "Mock Temperature" })).toBeVisible();
    expect(screen.queryByRole("option", { name: "Garden pump" })).not.toBeInTheDocument();
    fireEvent.change(sensorPicker, { target: { value: "sensor.mock_temperature" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Sensor custom name" }), { target: { value: "Kitchen temperature" } });
    expect(screen.getByText("Kitchen temperature")).toBeVisible();
    expect(screen.getByText(/22.4/)).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: /BatteryBattery level and status/ }));
    const batteryPicker = screen.getByRole("combobox", { name: "Battery entity" });
    expect(batteryPicker.querySelectorAll("option")).toHaveLength(2);
    fireEvent.change(batteryPicker, { target: { value: "sensor.entry_battery" } });
    expect(screen.getByText(/68/)).toBeVisible();
  });
});
