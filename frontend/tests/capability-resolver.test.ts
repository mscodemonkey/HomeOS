import { describe, expect, it } from "vitest";
import { resolveCapabilities } from "../src/core/capabilities/resolver";
import type { HassEntity } from "../src/types/home-assistant";

function entity(entityId: string, attributes: Record<string, unknown>): HassEntity {
  return { entity_id: entityId, state: "on", attributes, last_changed: "", last_updated: "" };
}

describe("capability resolver", () => {
  it("keeps an on/off-only light free of dimming and colour controls", () => {
    expect(resolveCapabilities(entity("light.porch", { supported_color_modes: ["onoff"] }))).toEqual(["on_off"]);
  });

  it("resolves advanced light features from advertised colour modes", () => {
    expect(resolveCapabilities(entity("light.lounge", { supported_color_modes: ["color_temp", "xy"], effect_list: ["pulse"] }))).toEqual(["brightness", "colour", "colour_temperature", "effects", "on_off"]);
  });

  it("resolves cover position and tilt independently", () => {
    expect(resolveCapabilities(entity("cover.blind", { current_position: 40 }))).toEqual(["open_close", "position"]);
  });

  it("classifies measurement sensors by device class", () => {
    expect(resolveCapabilities(entity("sensor.solar", { device_class: "power", unit_of_measurement: "W" }))).toEqual(["power"]);
  });
});
