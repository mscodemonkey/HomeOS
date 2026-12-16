import type { HassEntity, HassLike, RegistrySnapshot } from "../../types/home-assistant";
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
  private readonly reconciledStates = new Map<string, HassEntity>();

  constructor(hass: HassLike) {
    this.hass = hass;
  }

  updateHass(hass: HassLike): void {
    this.hass = hass;
    for (const [entityId, reconciled] of this.reconciledStates) {
      const pushed = hass.states[entityId];
      if (pushed && pushed.last_updated >= reconciled.last_updated) this.reconciledStates.delete(entityId);
    }
    this.listeners.forEach((listener) => listener());
  }

  getStates() {
    const states = { ...this.hass.states };
    for (const [entityId, entity] of this.reconciledStates) states[entityId] = entity;
    return Object.values(states);
  }

  getEntity(entityId: string) {
    return this.reconciledStates.get(entityId) ?? this.hass.states[entityId];
  }

  async refreshEntity(entityId: string) {
    const states = await this.hass.connection.sendMessagePromise<HassEntity[]>({ type: "get_states" });
    const entity = states.find((candidate) => candidate.entity_id === entityId);
    if (entity) this.reconciledStates.set(entityId, entity);
    else this.reconciledStates.delete(entityId);
    this.listeners.forEach((listener) => listener());
    return entity;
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
