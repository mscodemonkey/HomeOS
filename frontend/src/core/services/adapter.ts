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

export interface EntityOverride { included: boolean; displayName?: string; order: number; }
export interface EntityReference { entityId: string; platform?: string; uniqueId?: string; }
export interface HomeOSGroup { id: string; name: string; entityIds: string[]; }
export interface InclusionRule { id: string; areaIds: string[]; floorIds: string[]; labelIds: string[]; domains: string[]; deviceClasses: string[]; capabilities: string[]; }
export interface AppDiscoveryConfig { inclusionMode: "automatic" | "manual" | "rules"; explicitEntities: string[]; excludedEntities: string[]; rules: InclusionRule[]; }
export interface HomeOSProfile { id: string; name: string; newDevicePolicy: "auto_include" | "ask" | "keep_excluded"; discoveryInitialized: boolean; knownEntities: EntityReference[]; entityOverrides: Record<string, EntityOverride>; entityReferences: Record<string, EntityReference>; groups: HomeOSGroup[]; apps: Record<string, AppDiscoveryConfig>; }
export interface HomeOSConfiguration { schemaVersion: 2; diagnosticNote: string; activeProfileId: string; profiles: Record<string, HomeOSProfile>; }
export interface ConfigurationEnvelope {
  schemaVersion: 2;
  revision: number;
  configuration: HomeOSConfiguration;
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
  saveConfiguration(expectedRevision: number, configuration: HomeOSConfiguration): Promise<ConfigurationEnvelope>;
  saveDiagnosticNote(expectedRevision: number, note: string): Promise<ConfigurationEnvelope>;
  callService(request: ServiceRequest): Promise<ServiceResult>;
  subscribe(callback: () => void): () => void;
}
