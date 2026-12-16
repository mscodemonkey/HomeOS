import { resolveCapabilities } from "../../core/capabilities/resolver";
import { isIncluded, type DiscoveryCandidate } from "../../core/discovery/policy";
import { configurationKeyForEntity } from "../../core/discovery/references";
import type { HomeAssistantAdapter, HomeOSProfile } from "../../core/services/adapter";
import type { EntityRegistryEntry, RegistrySnapshot } from "../../types/home-assistant";
import { deviceIdentity } from "../framework/deviceIdentity";

export interface ResolvedAppEntity {
  registry: EntityRegistryEntry;
  areaId?: string;
  areaName: string;
  displayName: string;
  deviceIdentity?: string;
}

export function resolveAppEntities(appId: string, compatibleDomains: string[], registries: RegistrySnapshot, profile: HomeOSProfile, adapter: HomeAssistantAdapter): ResolvedAppEntity[] {
  const config = profile.apps[appId] ?? { inclusionMode: "automatic" as const, explicitEntities: [], excludedEntities: [], rules: [] };
  return registries.entities.flatMap((entity) => {
    const domain = entity.entity_id.split(".")[0] ?? "";
    const device = registries.devices.find((candidate) => candidate.id === entity.device_id);
    const areaId = entity.area_id ?? device?.area_id ?? undefined;
    const area = registries.areas.find((candidate) => candidate.area_id === areaId);
    const state = adapter.getEntity(entity.entity_id);
    const candidate: DiscoveryCandidate = {
      entityId: entity.entity_id,
      domain,
      labelIds: [...new Set([...(entity.labels ?? []), ...(device?.labels ?? [])])],
      capabilities: resolveCapabilities(state),
      compatible: compatibleDomains.includes(domain),
      ...(areaId ? { areaId } : {}),
      ...(area?.floor_id ? { floorId: area.floor_id } : {}),
      ...(typeof state?.attributes.device_class === "string" ? { deviceClass: state.attributes.device_class } : {}),
    };
    if (!isIncluded(candidate, config)) return [];
    const override = profile.entityOverrides[configurationKeyForEntity(entity, profile.entityReferences)];
    if (override?.included === false) return [];
    const identity = deviceIdentity(entity, registries.devices);
    return [{ registry: entity, ...(areaId ? { areaId } : {}), areaName: area?.name ?? "Other", displayName: override?.displayName || entity.name || entity.original_name || (typeof state?.attributes.friendly_name === "string" ? state.attributes.friendly_name : entity.entity_id), ...(identity ? { deviceIdentity: identity } : {}) }];
  }).sort((left, right) => left.areaName.localeCompare(right.areaName) || left.displayName.localeCompare(right.displayName));
}
