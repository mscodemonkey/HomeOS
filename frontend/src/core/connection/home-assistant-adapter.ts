import type { HassLike, RegistrySnapshot } from "../../types/home-assistant";
import type {
  ConfigurationEnvelope,
  HomeAssistantAdapter,
  InstallationInfo,
  ServiceRequest,
  ServiceResult,
} from "../services/adapter";

const REGISTRY_COMMANDS = {
  entities: "config/entity_registry/list",
  devices: "config/device_registry/list",
  areas: "config/area_registry/list",
  floors: "config/floor_registry/list",
  labels: "config/label_registry/list",
} as const;

export class InjectedHomeAssistantAdapter implements HomeAssistantAdapter {
  readonly mode = "home-assistant" as const;
  private hass: HassLike;
  private readonly listeners = new Set<() => void>();

  constructor(hass: HassLike) {
    this.hass = hass;
  }

  updateHass(hass: HassLike): void {
    this.hass = hass;
    this.listeners.forEach((listener) => listener());
  }

  getStates() {
    return Object.values(this.hass.states);
  }

  getEntity(entityId: string) {
    return this.hass.states[entityId];
  }

  async getRegistries(): Promise<RegistrySnapshot> {
    const snapshot: RegistrySnapshot = {
      entities: [], devices: [], areas: [], floors: [], labels: [], errors: {},
    };
    await Promise.all(
      Object.entries(REGISTRY_COMMANDS).map(async ([key, type]) => {
        const registry = key as keyof typeof REGISTRY_COMMANDS;
        try {
          const result = await this.hass.connection.sendMessagePromise<unknown[]>({ type });
          snapshot[registry] = result as never;
        } catch (error) {
          snapshot.errors[registry] = error instanceof Error ? error.message : String(error);
        }
      }),
    );
    return snapshot;
  }

  getInfo() {
    return this.hass.connection.sendMessagePromise<InstallationInfo>({ type: "homeos/info" });
  }

  getConfiguration() {
    return this.hass.connection.sendMessagePromise<ConfigurationEnvelope>({
      type: "homeos/config/get",
    });
  }

  saveDiagnosticNote(expectedRevision: number, diagnosticNote: string) {
    return this.getConfiguration().then((current) => this.saveConfiguration(expectedRevision, { ...current.configuration, diagnosticNote }));
  }

  saveConfiguration(expectedRevision: number, configuration: ConfigurationEnvelope["configuration"]) {
    return this.hass.connection.sendMessagePromise<ConfigurationEnvelope>({ type: "homeos/config/update", expectedRevision, configuration });
  }

  async callService(request: ServiceRequest): Promise<ServiceResult> {
    try {
      await this.hass.connection.sendMessagePromise({
        type: "call_service",
        domain: request.domain,
        service: request.service,
        service_data: request.data ?? {},
        target: request.target ?? {},
        return_response: false,
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : String(error) };
    }
  }

  subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }
}
