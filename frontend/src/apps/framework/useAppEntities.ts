import { useEffect, useMemo, useState } from "react";
import type { ConfigurationEnvelope, HomeAssistantAdapter } from "../../core/services/adapter";
import type { RegistrySnapshot } from "../../types/home-assistant";
import { resolveAppEntities, type ResolvedAppEntity } from "../shared/resolve-app-entities";

export interface AppEntityCollection {
  entities: ResolvedAppEntity[];
  groups: Map<string, ResolvedAppEntity[]>;
  loading: boolean;
  error: string;
  recovering: boolean;
}

export function useAppEntities(adapter: HomeAssistantAdapter, appId: string, domains: string[]): AppEntityCollection {
  const [stateRevision, refresh] = useState(0);
  const [registries, setRegistries] = useState<RegistrySnapshot>();
  const [configuration, setConfiguration] = useState<ConfigurationEnvelope>();
  const [error, setError] = useState("");
  const domainKey = domains.join("|");
  useEffect(() => adapter.subscribe(() => refresh((value) => value + 1)), [adapter]);
  useEffect(() => { Promise.all([adapter.getRegistries(), adapter.getConfiguration()]).then(([nextRegistries, nextConfiguration]) => { setRegistries(nextRegistries); setConfiguration(nextConfiguration); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason))); }, [adapter]);
  const profile = configuration?.configuration.profiles[configuration.configuration.activeProfileId];
  const entities = useMemo(() => { void stateRevision; return registries && profile ? resolveAppEntities(appId, domainKey.split("|").filter(Boolean), registries, profile, adapter) : []; }, [adapter, appId, domainKey, profile, registries, stateRevision]);
  const groups = useMemo(() => { const result = new Map<string, ResolvedAppEntity[]>(); for (const entity of entities) result.set(entity.areaName, [...(result.get(entity.areaName) ?? []), entity]); return result; }, [entities]);
  const unresolved = entities.filter(({ registry }) => { const state = adapter.getEntity(registry.entity_id)?.state; return !state || state === "unavailable" || state === "unknown"; }).length;
  return { entities, groups, loading: !registries || !configuration, error, recovering: entities.length > 0 && unresolved / entities.length >= 0.6 };
}
