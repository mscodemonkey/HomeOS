import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MockHomeAssistantAdapter } from "../src/mock/mock-adapter";
import { HomeOSShell } from "../src/shell/HomeOSShell";

describe("HomeOSShell", () => {
  it("renders a navigable mock shell from the app registry", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    expect(await screen.findByRole("heading", { name: "Home" })).toBeVisible();
    const lightsLauncher = await screen.findByRole("button", { name: /Lights:/ });
    expect(lightsLauncher).toBeVisible();
    expect(within(screen.getByLabelText("Dock")).queryByRole("button", { name: /Lights:/ })).not.toBeInTheDocument();
    expect(lightsLauncher.closest(".home-grid")).not.toBeNull();
    expect((lightsLauncher.closest(".home-launcher") as HTMLElement).style.gridColumn).toBe("1 / span 1");
    expect(lightsLauncher.querySelector("ha-icon")).toHaveAttribute("icon", "mdi:lightbulb");
    fireEvent.click((await screen.findAllByRole("button", { name: /Settings/ }))[0]!);
    expect(screen.getByRole("heading", { name: "Settings" })).toBeVisible();
  });

  it("opens the shared Lights app and runs capability-aware real-adapter actions", async () => {
    const adapter = new MockHomeAssistantAdapter();
    render(<HomeOSShell adapter={adapter} />);
    fireEvent.click(await screen.findByRole("button", { name: /Lights:/ }));
    expect(await screen.findByRole("heading", { name: "Lights" })).toBeVisible();
    expect(document.querySelector(".homeos-route-root")).toHaveClass("app-route");
    expect(await screen.findByText("1 of 3 on")).toBeVisible();
    const toggle = screen.getByRole("button", { name: /Turn on Mock Phase Zero Light/ });
    fireEvent.click(toggle);
    await waitFor(() => expect(adapter.getEntity("light.phase_zero_test")?.state).toBe("on"));
    expect(screen.queryByText("Command sent")).not.toBeInTheDocument();
    expect(adapter.getEntity("light.phase_zero_test")?.state).toBe("on");
    const unavailable = screen.getByRole("button", { name: /Turn on Unavailable fixture/ });
    expect(unavailable).toHaveAttribute("aria-disabled", "true");
    expect(unavailable.querySelector("ha-icon")).toHaveAttribute("icon", "mdi:lightbulb-outline");
    expect(unavailable.querySelector(".unavailable-mark")).not.toBeInTheDocument();
    const basicToggle = screen.getByRole("button", { name: /Turn off Mock Phase Zero Light/ });
    fireEvent.keyDown(basicToggle, { key: "Enter", shiftKey: true });
    expect(screen.getByText("This light supports on/off only.")).toBeVisible();
    expect(screen.queryByRole("slider", { name: "Mock Phase Zero Light brightness" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close Mock Phase Zero Light details" }));
    const advancedToggle = screen.getByRole("button", { name: /Turn off Advanced colour light/ });
    fireEvent.keyDown(advancedToggle, { key: "Enter", shiftKey: true });
    expect(screen.getByText("Philips · Hue colour lamp")).toBeVisible();
    const power = screen.getByRole("switch", { name: "Turn off Advanced colour light" });
    expect(power).toHaveAttribute("aria-checked", "true");
    fireEvent.click(power);
    await waitFor(() => expect(adapter.getEntity("light.advanced_fixture")?.state).toBe("off"));
    fireEvent.click(screen.getByRole("switch", { name: "Turn on Advanced colour light" }));
    await waitFor(() => expect(adapter.getEntity("light.advanced_fixture")?.state).toBe("on"));
    expect(screen.getByRole("slider", { name: "Advanced colour light brightness" })).toBeVisible();
    expect(screen.getByRole("slider", { name: "Advanced colour light colour temperature" })).toBeVisible();
    expect(screen.getByLabelText("Advanced colour light colour")).toBeVisible();
    expect(screen.getByRole("combobox", { name: "Advanced colour light effect" })).toBeVisible();
    const brightness = screen.getByRole("slider", { name: "Advanced colour light brightness" });
    fireEvent.change(brightness, { target: { value: "64" } });
    expect(adapter.getEntity("light.advanced_fixture")?.attributes.brightness).toBe(128);
    fireEvent.pointerUp(brightness);
    await waitFor(() => expect(adapter.getEntity("light.advanced_fixture")?.attributes.brightness).toBe(163));
    expect(screen.queryByRole("button", { name: /Apply/ })).not.toBeInTheDocument();
    expect(screen.queryByText("Command sent")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Set Advanced colour light colour to #7547f5" }));
    await waitFor(() => expect(adapter.getEntity("light.advanced_fixture")?.attributes.rgb_color).toEqual([117, 71, 245]));
    fireEvent.change(screen.getByRole("combobox", { name: "Advanced colour light effect" }), { target: { value: "Pulse" } });
    await waitFor(() => expect(adapter.getEntity("light.advanced_fixture")?.attributes.effect).toBe("Pulse"));
    fireEvent.click(screen.getByRole("button", { name: "Close Advanced colour light details" }));
    fireEvent.click(screen.getByRole("button", { name: "← Home" }));
    expect(await screen.findByRole("heading", { name: "Home" })).toBeVisible();
  });

  it("discovers Climate through the SDK and confirms target temperature changes", async () => {
    const adapter = new MockHomeAssistantAdapter();
    render(<HomeOSShell adapter={adapter} />);
    fireEvent.click(await screen.findByRole("button", { name: /Climate: Temperature and comfort/ }));
    expect(await screen.findByRole("heading", { name: "Climate" })).toBeVisible();
    expect(await screen.findByText("21.5°C")).toBeVisible();
    expect(screen.getByText("22°C")).toBeVisible();
    const activeClimate = screen.getByRole("button", { name: /Turn off Living room\. Heat\. Current 21\.5°C\. Target 22°C/ });
    expect(activeClimate).toHaveAttribute("aria-pressed", "true");
    expect(activeClimate.querySelector("ha-icon")).toHaveAttribute("icon", "mdi:air-conditioner");
    fireEvent.click(activeClimate);
    await waitFor(() => expect(adapter.getEntity("climate.living_room")?.state).toBe("off"));
    expect(activeClimate).toHaveAttribute("aria-pressed", "false");
    fireEvent.keyDown(activeClimate, { key: "Enter", shiftKey: true });
    expect(screen.getByRole("dialog", { name: "Living room" })).toBeVisible();
    expect(screen.getByText("Mockair · Breeze 2000")).toBeVisible();
    expect(screen.getByRole("switch", { name: "Turn on Living room" })).toHaveAttribute("aria-checked", "false");
    const fanSpeed = screen.getByRole("slider", { name: "Living room fan speed" });
    expect(fanSpeed).toHaveAttribute("max", "2");
    expect(fanSpeed).toHaveAttribute("aria-valuetext", "Medium");
    fireEvent.change(fanSpeed, { target: { value: "2" } });
    fireEvent.pointerUp(fanSpeed);
    await waitFor(() => expect(adapter.getEntity("climate.living_room")?.attributes.fan_mode).toBe("high"));
    expect(fanSpeed).toHaveAttribute("aria-valuetext", "High");
    const automaticFan = screen.getByRole("switch", { name: "Living room automatic fan speed" });
    expect(automaticFan).toHaveAttribute("aria-checked", "false");
    fireEvent.click(automaticFan);
    await waitFor(() => expect(adapter.getEntity("climate.living_room")?.attributes.fan_mode).toBe("auto"));
    expect(screen.getByText("Automatic")).toBeVisible();
    expect(screen.getByRole("slider", { name: "Living room fan speed" })).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Set Living room mode to Off" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Turn on Living room" }));
    await waitFor(() => expect(adapter.getEntity("climate.living_room")?.state).toBe("heat"));
    const increase = screen.getByRole("button", { name: "Increase Living room target temperature" });
    fireEvent.click(increase);
    await waitFor(() => expect(adapter.getEntity("climate.living_room")?.attributes.temperature).toBe(22.5));
    expect(screen.getAllByText("22.5°C")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Set Living room mode to Cool" }));
    await waitFor(() => expect(adapter.getEntity("climate.living_room")?.state).toBe("cool"));
    fireEvent.click(screen.getByRole("button", { name: "Close Living room details" }));
  });

  it("animates the icon container until Home Assistant confirms a light state", async () => {
    const adapter = new MockHomeAssistantAdapter();
    vi.spyOn(adapter, "callService").mockImplementation(() => new Promise(() => undefined));
    render(<HomeOSShell adapter={adapter} />);
    fireEvent.click(await screen.findByRole("button", { name: /Lights:/ }));
    const toggle = await screen.findByRole("button", { name: /Turn on Mock Phase Zero Light/ });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-busy", "true");
    expect(toggle).toBeDisabled();
    expect(toggle.querySelector(".light-state-icon")).toHaveClass("feedback-pending");
    expect(screen.queryByText("Command sent")).not.toBeInTheDocument();
  });

  it("shows a connecting pulse before an entity's first live state arrives", async () => {
    const adapter = new MockHomeAssistantAdapter();
    const getRegistries = adapter.getRegistries.bind(adapter);
    const getEntity = adapter.getEntity.bind(adapter);
    const recovered = new Set<string>();
    vi.spyOn(adapter, "getEntity").mockImplementation((entityId) => recovered.has(entityId) ? { entity_id: entityId, state: "off", attributes: { friendly_name: entityId }, last_changed: "2026-12-16T00:00:00Z", last_updated: "2026-12-16T00:00:00Z" } : getEntity(entityId));
    vi.spyOn(adapter, "getRegistries").mockImplementation(async () => {
      const registries = await getRegistries();
      return { ...registries, entities: [...registries.entities, { entity_id: "light.connecting_fixture", name: "Connecting fixture" }, { entity_id: "light.connecting_fixture_two", name: "Connecting fixture two" }, { entity_id: "light.connecting_fixture_three", name: "Connecting fixture three" }] };
    });
    render(<HomeOSShell adapter={adapter} />);
    fireEvent.click(await screen.findByRole("button", { name: /Lights:/ }));
    const connecting = await screen.findByRole("button", { name: /Connecting fixture\. Starting up…/ });
    expect(connecting).toHaveAttribute("aria-busy", "true");
    expect(connecting).toHaveAttribute("aria-disabled", "true");
    expect(connecting.querySelector(".light-state-icon")).toHaveClass("feedback-connecting");
    expect(connecting.querySelector("ha-icon")).toHaveAttribute("icon", "mdi:lightbulb-outline");
    recovered.add("light.connecting_fixture");
    recovered.add("light.connecting_fixture_two");
    recovered.add("light.connecting_fixture_three");
    await adapter.callService({ domain: "light", service: "turn_on", target: { entity_id: "light.phase_zero_test" } });
    await waitFor(() => expect(screen.queryByText("Starting up…")).not.toBeInTheDocument());
    expect(screen.getByRole("button", { name: /Unavailable fixture\. No response/ })).toHaveAttribute("aria-busy", "false");
  });

  it("uses one accessible error pulse when a light command fails", async () => {
    const adapter = new MockHomeAssistantAdapter();
    vi.spyOn(adapter, "callService").mockResolvedValue({ success: false, error: "Rejected by Home Assistant" });
    render(<HomeOSShell adapter={adapter} />);
    fireEvent.click(await screen.findByRole("button", { name: /Lights:/ }));
    const toggle = await screen.findByRole("button", { name: /Turn on Mock Phase Zero Light/ });
    fireEvent.click(toggle);
    await waitFor(() => expect(toggle.querySelector(".light-state-icon")).toHaveClass("feedback-error"));
    expect(screen.getByRole("alert")).toHaveTextContent("Rejected by Home Assistant");
    expect(toggle).toHaveAccessibleName(/Rejected by Home Assistant/);
  });

  it("reconciles fresh Home Assistant state before reporting a confirmation timeout", async () => {
    const adapter = new MockHomeAssistantAdapter();
    vi.spyOn(adapter, "subscribe").mockReturnValue(() => undefined);
    const refreshEntity = vi.spyOn(adapter, "refreshEntity");
    render(<HomeOSShell adapter={adapter} />);
    fireEvent.click(await screen.findByRole("button", { name: /Lights:/ }));
    const toggle = await screen.findByRole("button", { name: /Turn on Mock Phase Zero Light/ });
    vi.useFakeTimers();
    fireEvent.click(toggle);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(refreshEntity).toHaveBeenCalledWith("light.phase_zero_test");
    expect(screen.getByRole("button", { name: /Turn off Mock Phase Zero Light/ })).not.toHaveAccessibleName(/did not confirm|Could not verify/);
    vi.useRealTimers();
  });

  it("supports explicit theme and glass quality controls", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click((await screen.findAllByRole("button", { name: /Settings/ }))[0]!);
    fireEvent.click(screen.getByRole("button", { name: "dark" }));
    fireEvent.click(screen.getByRole("button", { name: "opaque" }));
    expect(document.documentElement.dataset.homeosTheme).toBe("dark");
    expect(document.documentElement.dataset.homeosGlass).toBe("opaque");
    expect(document.querySelector(".homeos-shell")).toHaveAttribute("data-homeos-theme", "dark");
    expect(document.querySelector(".homeos-shell")).toHaveAttribute("data-homeos-glass", "opaque");
  });

  it("keeps Phase 0 diagnostics reachable from settings", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click((await screen.findAllByRole("button", { name: /Settings/ }))[0]!);
    fireEvent.click(screen.getByRole("button", { name: /Open diagnostics/ }));
    expect(screen.getByRole("heading", { name: "Technical validation" })).toBeVisible();
    expect(container.querySelector("style")).toBeInTheDocument();
  });

  it("supports entity exclusion and revision-safe saving", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(await screen.findByRole("button", { name: /Devices:/ }));
    expect(container.querySelector("style")).toBeInTheDocument();
    const included = await screen.findAllByRole("button", { name: "Included" });
    fireEvent.click(included[0]!);
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByText("Saved revision 1.")).toBeVisible();
    expect(container.querySelector('style[data-homeos-styles="entity-manager"]')).toBeInTheDocument();
  });

  it("supports the full virtual-group lifecycle", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(await screen.findByRole("button", { name: /Devices:/ }));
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
    fireEvent.click(await screen.findByRole("button", { name: /Devices:/ }));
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
    expect(screen.getByRole("button", { name: "Undo last home screen change" })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Undo last home screen change" }));
    fireEvent.click(screen.getByRole("button", { name: "Done editing" }));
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
    expect(sensors).toHaveClass("dragging");
    expect(sensors).toHaveClass("pickup-feedback");
    fireEvent.pointerMove(sensors, { pointerId: 1, clientX: 650, clientY: 150 });
    fireEvent.pointerUp(sensors, { pointerId: 1, clientX: 650, clientY: 150 });
    expect(screen.getByText("Layout changed. Choose Done to keep it.")).toBeVisible();
    expect(screen.getByRole("button", { name: "Undo last home screen change" })).toBeEnabled();
  });

  it("keeps the long-pressed launcher picked up when edit mode begins", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    const cameras = screen.getByRole("button", { name: /Cameras:/ }).closest(".home-launcher")!;
    vi.useFakeTimers();
    try {
      fireEvent.pointerDown(cameras, { pointerId: 41, clientX: 180, clientY: 180 });
      act(() => { vi.advanceTimersByTime(550); });
      expect(screen.getByRole("button", { name: "Done editing" })).toBeVisible();
      expect(cameras).toHaveClass("dragging");
      expect(cameras).toHaveClass("pickup-feedback");
      expect((cameras.querySelector(".app-icon") as HTMLElement).style.getPropertyValue("--pickup-ring")).not.toBe("");
      expect(container.querySelector(".launcher-edit-bar")).toBeInTheDocument();
      act(() => { vi.advanceTimersByTime(700); });
      expect(cameras).toHaveClass("dragging");
      expect(cameras).not.toHaveClass("pickup-feedback");
      fireEvent.pointerUp(cameras, { pointerId: 41, clientX: 180, clientY: 180 });
    } finally {
      vi.useRealTimers();
    }
  });

  it("moves launchers into and back out of the Dock with the same drag gesture", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    const grid = container.querySelector(".home-grid")!;
    const dock = screen.getByLabelText("Dock") as HTMLElement;
    Object.defineProperty(grid, "getBoundingClientRect", { value: () => ({ left: 0, top: 0, width: 800, height: 360, right: 800, bottom: 360, x: 0, y: 0, toJSON: () => ({}) }) });
    Object.defineProperty(dock, "getBoundingClientRect", { value: () => ({ left: 100, top: 400, width: 400, height: 110, right: 500, bottom: 510, x: 100, y: 400, toJSON: () => ({}) }) });

    const gridLights = screen.getByRole("button", { name: /Lights:/ }).closest(".home-launcher")!;
    fireEvent.pointerDown(gridLights, { pointerId: 7, clientX: 40, clientY: 40 });
    fireEvent.pointerMove(gridLights, { pointerId: 7, clientX: 300, clientY: 450 });
    expect(container.querySelector(".dock-drop-preview")).toBeInTheDocument();
    fireEvent.pointerUp(gridLights, { pointerId: 7, clientX: 300, clientY: 450 });
    expect(within(dock).getByRole("button", { name: /Lights:/ })).toBeVisible();

    const dockLights = within(dock).getByRole("button", { name: /Lights:/ }).closest(".home-launcher")!;
    fireEvent.pointerDown(dockLights, { pointerId: 8, clientX: 300, clientY: 450 });
    fireEvent.pointerMove(dockLights, { pointerId: 8, clientX: 650, clientY: 150 });
    expect(container.querySelector(".grid-drop-preview")).toBeInTheDocument();
    fireEvent.pointerUp(dockLights, { pointerId: 8, clientX: 650, clientY: 150 });
    expect(within(dock).queryByRole("button", { name: /Lights:/ })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Lights:/ }).closest(".home-grid")).not.toBeNull();
  });

  it("creates, renames and moves a launcher between home-screen pages", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));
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
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));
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
    const clearInterval = vi.spyOn(window, "clearInterval");
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));
    fireEvent.click(screen.getByRole("button", { name: /ClockLocal time and date/ }));
    expect(screen.getByRole("button", { name: "Configure Clock" })).toBeVisible();
    fireEvent.click(screen.getByRole("checkbox", { name: "Show seconds" }));
    fireEvent.click(screen.getByRole("button", { name: "2 × 2" }));
    expect(screen.getByRole("button", { name: "2 × 2" })).toHaveAttribute("aria-pressed", "true");
    clearInterval.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "Remove widget" }));
    expect(screen.queryByRole("button", { name: "Configure Clock" })).not.toBeInTheDocument();
    expect(clearInterval).toHaveBeenCalled();
    clearInterval.mockRestore();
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
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));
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

  it("runs capability-aware light, climate and scene widget actions", async () => {
    const adapter = new MockHomeAssistantAdapter();
    render(<HomeOSShell adapter={adapter} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));

    fireEvent.click(screen.getByRole("button", { name: /LightToggle and brightness/ }));
    fireEvent.change(screen.getByRole("combobox", { name: "Light entity" }), { target: { value: "light.phase_zero_test" } });
    fireEvent.click(screen.getByRole("button", { name: /ClimateTemperature and target/ }));
    fireEvent.change(screen.getByRole("combobox", { name: "Climate entity" }), { target: { value: "climate.living_room" } });
    fireEvent.click(screen.getByRole("button", { name: /SceneActivate a scene/ }));
    fireEvent.change(screen.getByRole("combobox", { name: "Scene entity" }), { target: { value: "scene.evening" } });
    fireEvent.click(screen.getByRole("button", { name: "Done editing" }));
    await screen.findByText("Layout saved at revision 1.");

    fireEvent.click(screen.getByRole("button", { name: "Turn on Mock Phase Zero Light" }));
    expect(await screen.findByText("Command sent")).toBeVisible();
    expect(adapter.getEntity("light.phase_zero_test")?.state).toBe("on");
    fireEvent.click(screen.getByRole("button", { name: "Increase target temperature" }));
    expect(adapter.getEntity("climate.living_room")?.attributes.temperature).toBe(22.5);
    fireEvent.click(screen.getByRole("button", { name: "Activate" }));
    expect(adapter.getEntity("scene.evening")?.state).not.toBe("scening");
  });

  it("disables unavailable widget controls and exposes the state without relying on colour", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));
    fireEvent.click(screen.getByRole("button", { name: /LightToggle and brightness/ }));
    fireEvent.change(screen.getByRole("combobox", { name: "Light entity" }), { target: { value: "light.unavailable_fixture" } });
    fireEvent.click(screen.getByRole("button", { name: "Done editing" }));
    await screen.findByText("Layout saved at revision 1.");
    expect(screen.getByText("Unavailable")).toBeVisible();
    expect(screen.getByRole("button", { name: "Turn on Unavailable fixture" })).toBeDisabled();
  });

  it("reports configuration loading errors", async () => {
    const adapter = new MockHomeAssistantAdapter();
    vi.spyOn(adapter, "getConfiguration").mockRejectedValueOnce(new Error("fixture failure"));
    render(<HomeOSShell adapter={adapter} />);
    expect(await screen.findByText(/Could not load layout: fixture failure/)).toBeVisible();
  });

  it("projects the rendered grid across mobile, tablet, desktop and expanded breakpoints", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    const grid = container.querySelector(".home-grid") as HTMLElement;
    for (const [width, columns] of [[390, "4"], [800, "6"], [1200, "8"], [1600, "12"]] as const) {
      Object.defineProperty(window, "innerWidth", { configurable: true, value: width });
      fireEvent(window, new Event("resize"));
      expect(grid.style.getPropertyValue("--home-columns")).toBe(columns);
    }
  });

  it("adds and removes launchers and edits dock membership", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));
    fireEvent.click(screen.getByRole("button", { name: /EnergyPower and energy flows/ }));
    const launcher = screen.getByRole("button", { name: /Energy: Power and energy flows/ }).closest(".home-launcher") as HTMLElement;
    fireEvent.click(within(launcher).getByRole("button", { name: "Add to dock" }));
    const dock = screen.getByLabelText("Dock") as HTMLElement;
    expect(within(dock).getByRole("button", { name: /Energy:/ })).toBeVisible();
    fireEvent.click(within(dock).getByRole("button", { name: "Remove Energy" }));
    expect(screen.queryByRole("button", { name: /Energy: Power and energy flows/ })).not.toBeInTheDocument();
  });

  it("persists wallpaper, icon, label and badge preferences with layout saves", async () => {
    const adapter = new MockHomeAssistantAdapter();
    render(<HomeOSShell adapter={adapter} />);
    await screen.findByText("Recommended layout ready to save.");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Customize Home Screen" }));
    fireEvent.change(screen.getByRole("combobox", { name: "Wallpaper" }), { target: { value: "aurora" } });
    fireEvent.change(screen.getByRole("combobox", { name: "Icon size" }), { target: { value: "large" } });
    fireEvent.click(screen.getByRole("checkbox", { name: "Show labels" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Lights badges" }));
    fireEvent.click(screen.getByRole("button", { name: "Done editing" }));
    await screen.findByText("Layout saved at revision 1.");
    const profile = (await adapter.getConfiguration()).configuration.profiles.default!;
    expect(profile.appearance).toMatchObject({ wallpaper: "aurora", iconSize: "large", showLabels: false, badgeApps: { lights: false } });
  });

  it("persists and runs an accessible Control Centre entity control", async () => {
    const adapter = new MockHomeAssistantAdapter();
    render(<HomeOSShell adapter={adapter} />);
    fireEvent.click(screen.getByRole("button", { name: "Open Control Centre" }));
    const edit = await screen.findByRole("button", { name: "Edit controls" });
    await waitFor(() => expect(edit).toBeEnabled());
    fireEvent.click(edit);
    fireEvent.change(screen.getByRole("combobox", { name: "Target" }), { target: { value: "light.phase_zero_test" } });
    fireEvent.click(screen.getByRole("button", { name: "Add control" }));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await screen.findByText("Saved revision 1.");
    fireEvent.click(screen.getByRole("button", { name: "Mock Phase Zero Light control" }));
    expect(adapter.getEntity("light.phase_zero_test")?.state).toBe("on");
    expect((await adapter.getConfiguration()).configuration.profiles.default!.controlCentre.items).toHaveLength(1);
  });
});
