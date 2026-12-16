import type { HassEntity, RegistrySnapshot } from "../types/home-assistant";
import type {
  ConfigurationEnvelope,
  HomeAssistantAdapter,
  ServiceRequest,
  ServiceResult,
} from "../core/services/adapter";

const now = new Date().toISOString();

export class MockHomeAssistantAdapter implements HomeAssistantAdapter {
  readonly mode = "mock" as const;
  private revision = 0;
  private note = "";
  private configuration: ConfigurationEnvelope["configuration"] = { schemaVersion: 3, diagnosticNote: "", activeProfileId: "default", profiles: { default: mockProfile() } };
  private readonly listeners = new Set<() => void>();
  private readonly states: Record<string, HassEntity> = {
    "light.phase_zero_test": {
      entity_id: "light.phase_zero_test",
      state: "off",
      attributes: { friendly_name: "Mock Phase Zero Light", supported_color_modes: ["onoff"] },
      last_changed: now,
      last_updated: now,
    },
    "light.unavailable_fixture": {
      entity_id: "light.unavailable_fixture",
      state: "unavailable",
      attributes: { friendly_name: "Unavailable fixture", supported_color_modes: ["brightness"] },
      last_changed: now,
      last_updated: now,
    },
    "light.advanced_fixture": {
      entity_id: "light.advanced_fixture",
      state: "on",
      attributes: { friendly_name: "Advanced colour light", supported_color_modes: ["color_temp", "rgb"], brightness: 128, min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500, color_temp_kelvin: 3000, rgb_color: [255, 128, 64], effect: "None", effect_list: ["None", "Pulse"] },
      last_changed: now,
      last_updated: now,
    },
    "sensor.mock_temperature": {
      entity_id: "sensor.mock_temperature",
      state: "22.4",
      attributes: { friendly_name: "Mock Temperature", unit_of_measurement: "°C" },
      last_changed: now,
      last_updated: now,
    },
    "sensor.entry_battery": {
      entity_id: "sensor.entry_battery", state: "68",
      attributes: { friendly_name: "Entry sensor battery", device_class: "battery", unit_of_measurement: "%" },
      last_changed: now, last_updated: now,
    },
    "climate.living_room": {
      entity_id: "climate.living_room", state: "heat",
      attributes: { friendly_name: "Living room", current_temperature: 21.5, temperature: 22, min_temp: 7, max_temp: 35, target_temp_step: 0.5, temperature_unit: "°C", hvac_modes: ["off", "heat", "cool", "auto"], fan_mode: "medium", fan_modes: ["auto", "low", "medium", "high"] },
      last_changed: now, last_updated: now,
    },
    "scene.evening": {
      entity_id: "scene.evening", state: "scening",
      attributes: { friendly_name: "Evening" }, last_changed: now, last_updated: now,
    },
    "switch.garden_pump": {
      entity_id: "switch.garden_pump", state: "off",
      attributes: { friendly_name: "Garden pump" }, last_changed: now, last_updated: now,
    },
    "camera.front_door": {
      entity_id: "camera.front_door", state: "unavailable",
      attributes: { friendly_name: "Front door", entity_picture: null }, last_changed: now, last_updated: now,
    },
  };

  getStates() { return Object.values(this.states); }
  getEntity(entityId: string) { return this.states[entityId]; }
  async refreshEntity(entityId: string) { return this.states[entityId]; }

  async getRegistries(): Promise<RegistrySnapshot> {
    return {
      entities: Object.keys(this.states).map((entity_id) => ({ entity_id, ...(entity_id === "climate.living_room" ? { device_id: "mock-climate-device", platform: "mock_climate" } : {}), ...(entity_id === "light.advanced_fixture" ? { device_id: "mock-light-device", platform: "hue" } : {}) })),
      devices: [{ id: "mock-device" }, { id: "mock-climate-device", manufacturer: "Mockair", model: "Breeze 2000" }, { id: "mock-light-device", manufacturer: "Philips", model: "Hue colour lamp" }],
      areas: [{ area_id: "mock-room" }],
      floors: [{ floor_id: "mock-floor" }],
      labels: [{ label_id: "mock-label" }],
      errors: {},
    };
  }

  async getInfo() {
    return { version: "0.4.35-mock", authenticated: false, userId: "mock-user", isAdmin: true, phase: 4 };
  }

  async getConfiguration(): Promise<ConfigurationEnvelope> {
    return { schemaVersion: 3, revision: this.revision, configuration: structuredClone(this.configuration) };
  }

  async saveDiagnosticNote(expectedRevision: number, note: string): Promise<ConfigurationEnvelope> {
    if (expectedRevision !== this.revision) throw new Error("Mock revision conflict");
    this.revision += 1;
    this.note = note;
    this.configuration = { ...this.configuration, diagnosticNote: note };
    return this.getConfiguration();
  }

  async saveConfiguration(expectedRevision: number, configuration: ConfigurationEnvelope["configuration"]): Promise<ConfigurationEnvelope> {
    if (expectedRevision !== this.revision) throw new Error("Mock revision conflict");
    this.revision += 1;
    this.note = configuration.diagnosticNote;
    this.configuration = structuredClone(configuration);
    return this.getConfiguration();
  }

  async callService(request: ServiceRequest): Promise<ServiceResult> {
    const target = request.target?.entity_id;
    const entityId = Array.isArray(target) ? target[0] : target;
    const entity = entityId ? this.states[entityId] : undefined;
    if (!entityId || !entity) return { success: false, error: "Mock target is unavailable" };
    if (request.domain === "light" && entityId.startsWith("light.") && ["turn_on", "turn_off"].includes(request.service)) {
      entity.state = request.service === "turn_on" ? "on" : "off";
      if (typeof request.data?.brightness_pct === "number") entity.attributes.brightness = Math.round(request.data.brightness_pct * 2.55);
      if (typeof request.data?.color_temp_kelvin === "number") entity.attributes.color_temp_kelvin = request.data.color_temp_kelvin;
      if (Array.isArray(request.data?.rgb_color)) entity.attributes.rgb_color = request.data.rgb_color;
      if (typeof request.data?.effect === "string") entity.attributes.effect = request.data.effect;
    } else if (request.domain === "climate" && entityId.startsWith("climate.") && request.service === "set_temperature" && typeof request.data?.temperature === "number") {
      entity.attributes.temperature = request.data.temperature;
    } else if (request.domain === "climate" && entityId.startsWith("climate.") && ["turn_on", "turn_off"].includes(request.service)) {
      entity.state = request.service === "turn_off" ? "off" : String((entity.attributes.hvac_modes as string[] | undefined)?.find((mode) => mode !== "off") ?? "heat");
    } else if (request.domain === "climate" && entityId.startsWith("climate.") && request.service === "set_hvac_mode" && typeof request.data?.hvac_mode === "string") {
      entity.state = request.data.hvac_mode;
    } else if (request.domain === "climate" && entityId.startsWith("climate.") && request.service === "set_fan_mode" && typeof request.data?.fan_mode === "string") {
      entity.attributes.fan_mode = request.data.fan_mode;
    } else if (request.domain === "scene" && entityId.startsWith("scene.") && request.service === "turn_on") {
      entity.state = new Date().toISOString();
    } else return { success: false, error: "Unsupported mock service" };
    entity.last_updated = new Date().toISOString();
    this.listeners.forEach((listener) => listener());
    return { success: true };
  }

  subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }
}

function mockProfile() {
  return { id: "default", name: "Home", newDevicePolicy: "ask" as const, discoveryInitialized: false, knownEntities: [], entityOverrides: {}, entityReferences: {}, groups: [], apps: {}, appearance: { wallpaper: "default-blue", iconSize: "medium" as const, showLabels: true, badgesEnabled: true, badgeApps: {} }, homeScreen: { pages: [{ id: "main", name: "Home", items: [] }], dock: [] }, controlCentre: { items: [] } };
}
