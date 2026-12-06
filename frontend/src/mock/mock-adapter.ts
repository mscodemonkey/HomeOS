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
  private readonly listeners = new Set<() => void>();
  private readonly states: Record<string, HassEntity> = {
    "light.phase_zero_test": {
      entity_id: "light.phase_zero_test",
      state: "off",
      attributes: { friendly_name: "Mock Phase Zero Light", supported_color_modes: ["onoff"] },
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
      attributes: { friendly_name: "Living room", current_temperature: 21.5, temperature: 22 },
      last_changed: now, last_updated: now,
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

  async getRegistries(): Promise<RegistrySnapshot> {
    return {
      entities: Object.keys(this.states).map((entity_id) => ({ entity_id })),
      devices: [{ id: "mock-device" }],
      areas: [{ area_id: "mock-room" }],
      floors: [{ floor_id: "mock-floor" }],
      labels: [{ label_id: "mock-label" }],
      errors: {},
    };
  }

  async getInfo() {
    return { version: "0.3.6-mock", authenticated: false, userId: "mock-user", isAdmin: true, phase: 3 };
  }

  async getConfiguration(): Promise<ConfigurationEnvelope> {
    return { schemaVersion: 3, revision: this.revision, configuration: { schemaVersion: 3, diagnosticNote: this.note, activeProfileId: "default", profiles: { default: mockProfile() } } };
  }

  async saveDiagnosticNote(expectedRevision: number, note: string): Promise<ConfigurationEnvelope> {
    if (expectedRevision !== this.revision) throw new Error("Mock revision conflict");
    this.revision += 1;
    this.note = note;
    return this.getConfiguration();
  }

  async saveConfiguration(expectedRevision: number, configuration: ConfigurationEnvelope["configuration"]): Promise<ConfigurationEnvelope> {
    if (expectedRevision !== this.revision) throw new Error("Mock revision conflict");
    this.revision += 1;
    this.note = configuration.diagnosticNote;
    return { schemaVersion: 3, revision: this.revision, configuration: structuredClone(configuration) };
  }

  async callService(request: ServiceRequest): Promise<ServiceResult> {
    const target = request.target?.entity_id;
    const entityId = Array.isArray(target) ? target[0] : target;
    const entity = entityId ? this.states[entityId] : undefined;
    if (request.domain !== "light" || !entityId?.startsWith("light.") || !entity) {
      return { success: false, error: "Mock target is not an available light" };
    }
    if (request.service !== "turn_on" && request.service !== "turn_off") {
      return { success: false, error: "Unsupported mock light service" };
    }
    entity.state = request.service === "turn_on" ? "on" : "off";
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
  return { id: "default", name: "Home", newDevicePolicy: "ask" as const, discoveryInitialized: false, knownEntities: [], entityOverrides: {}, entityReferences: {}, groups: [], apps: {}, appearance: { wallpaper: "default-blue", iconSize: "medium" as const, showLabels: true, badgesEnabled: true }, homeScreen: { pages: [{ id: "main", name: "Home", items: [] }], dock: [] }, controlCentre: { items: [] } };
}
