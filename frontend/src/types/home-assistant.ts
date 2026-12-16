export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
}

export interface HassConnection {
  sendMessagePromise<T>(message: Record<string, unknown>): Promise<T>;
}

export interface HassLike {
  connection: HassConnection;
  states: Record<string, HassEntity>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, string | string[]>,
  ): Promise<unknown>;
}

export interface RegistrySnapshot {
  entities: EntityRegistryEntry[];
  devices: DeviceRegistryEntry[];
  areas: AreaRegistryEntry[];
  floors: FloorRegistryEntry[];
  labels: LabelRegistryEntry[];
  errors: Partial<Record<"entities" | "devices" | "areas" | "floors" | "labels", string>>;
}

export interface EntityRegistryEntry { entity_id: string; unique_id?: string; platform?: string; device_id?: string | null; area_id?: string | null; name?: string | null; original_name?: string | null; icon?: string | null; disabled_by?: string | null; hidden_by?: string | null; labels?: string[]; }
export interface DeviceRegistryEntry { id: string; name?: string | null; name_by_user?: string | null; area_id?: string | null; labels?: string[]; manufacturer?: string | null; model?: string | null; model_id?: string | null; }
export interface AreaRegistryEntry { area_id: string; name?: string; floor_id?: string | null; }
export interface FloorRegistryEntry { floor_id: string; name?: string; }
export interface LabelRegistryEntry { label_id: string; name?: string; }
