import { describe, expect, it } from "vitest";
import { deviceIdentity } from "../src/apps/framework/deviceIdentity";

describe("deviceIdentity", () => {
  it("prefers manufacturer and model metadata", () => {
    expect(deviceIdentity({ entity_id: "climate.bedroom", device_id: "device" }, [{ id: "device", manufacturer: "Gree", model: "GWH12AGC" }])).toBe("Gree · GWH12AGC");
  });

  it("does not repeat a manufacturer already present in the model", () => {
    expect(deviceIdentity({ entity_id: "light.lamp", device_id: "device" }, [{ id: "device", manufacturer: "Philips", model: "Philips Hue Go" }])).toBe("Philips Hue Go");
  });

  it("falls back to a human-readable integration name", () => {
    expect(deviceIdentity({ entity_id: "light.lamp", platform: "philips_hue" }, [])).toBe("Philips Hue");
  });
});
