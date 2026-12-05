import type { HassEntity, RegistrySnapshot } from "../../types/home-assistant";

export interface ServiceRequest {
  domain: string;
  service: string;
  target?: {
    entity_id?: string | string[];
    device_id?: string | string[];
    area_id?: string | string[];
  };
  data?: Record<string, unknown>;
}

export interface ServiceResult {
  success: boolean;
  error?: string;
}

export interface ConfigurationEnvelope {
  schemaVersion: 1;
  revision: number;
  configuration: { schemaVersion: 1; diagnosticNote: string };
}

export interface InstallationInfo {
  version: string;
  authenticated: boolean;
  userId: string;
  isAdmin: boolean;
  phase: number;
}

export interface HomeAssistantAdapter {
  readonly mode: "home-assistant" | "mock";
  getStates(): HassEntity[];
  getEntity(entityId: string): HassEntity | undefined;
  getRegistries(): Promise<RegistrySnapshot>;
  getInfo(): Promise<InstallationInfo>;
  getConfiguration(): Promise<ConfigurationEnvelope>;
  saveDiagnosticNote(expectedRevision: number, note: string): Promise<ConfigurationEnvelope>;
  callService(request: ServiceRequest): Promise<ServiceResult>;
  subscribe(callback: () => void): () => void;
}
