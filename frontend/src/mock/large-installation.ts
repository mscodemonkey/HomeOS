import type { HassEntity, RegistrySnapshot } from "../types/home-assistant";

const domains = ["light", "sensor", "switch", "binary_sensor", "climate"] as const;

export function createLargeInstallationFixture(count = 2000): { states: Record<string, HassEntity>; registries: RegistrySnapshot } {
  const states: Record<string, HassEntity> = {};
  const entities = Array.from({ length: count }, (_, index) => {
    const domain = domains[index % domains.length];
    const entity_id = `${domain}.fixture_${String(index + 1).padStart(4, "0")}`;
    states[entity_id] = {
      entity_id,
      state: index % 17 === 0 ? "unavailable" : domain === "sensor" ? String(18 + (index % 10)) : "off",
      attributes: { friendly_name: `Fixture entity ${index + 1}`, ...(domain === "sensor" ? { device_class: "temperature", unit_of_measurement: "°C" } : {}) },
      last_changed: "2026-12-05T00:00:00Z",
      last_updated: "2026-12-05T00:00:00Z",
    };
    return { entity_id, platform: "homeos_fixture", unique_id: `fixture-${index + 1}`, area_id: `fixture-area-${index % 20}` };
  });
  return {
    states,
    registries: {
      entities,
      devices: [],
      areas: Array.from({ length: 20 }, (_, index) => ({ area_id: `fixture-area-${index}`, name: `Fixture area ${index + 1}` })),
      floors: [{ floor_id: "fixture-floor", name: "Fixture floor" }],
      labels: [{ label_id: "fixture-label", name: "Fixture" }],
      errors: {},
    },
  };
}
