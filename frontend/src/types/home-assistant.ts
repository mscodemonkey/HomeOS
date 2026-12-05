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
  entities: unknown[];
  devices: unknown[];
  areas: unknown[];
  floors: unknown[];
  labels: unknown[];
  errors: Partial<Record<"entities" | "devices" | "areas" | "floors" | "labels", string>>;
}
