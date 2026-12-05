import type { EntityReference } from "../services/adapter";
import type { HomeOSProfile } from "../services/adapter";
import type { EntityRegistryEntry } from "../../types/home-assistant";

export function captureReference(entity: EntityRegistryEntry): EntityReference {
  return {
    entityId: entity.entity_id,
    ...(entity.platform ? { platform: entity.platform } : {}),
    ...(entity.unique_id ? { uniqueId: entity.unique_id } : {}),
  };
}

export function resolveEntityId(configuredId: string, references: Record<string, EntityReference>, entities: EntityRegistryEntry[]): string | undefined {
  if (entities.some((entity) => entity.entity_id === configuredId)) return configuredId;
  const reference = references[configuredId];
  if (!reference?.platform || !reference.uniqueId) return undefined;
  return entities.find((entity) => entity.platform === reference.platform && entity.unique_id === reference.uniqueId)?.entity_id;
}

export function configurationKeyForEntity(entity: EntityRegistryEntry, references: Record<string, EntityReference>): string {
  if (references[entity.entity_id]) return entity.entity_id;
  if (!entity.platform || !entity.unique_id) return entity.entity_id;
  return Object.entries(references).find(([, reference]) => reference.platform === entity.platform && reference.uniqueId === entity.unique_id)?.[0] ?? entity.entity_id;
}

export function resolveEntityIds(configuredIds: string[], references: Record<string, EntityReference>, entities: EntityRegistryEntry[]): string[] {
  return [...new Set(configuredIds.flatMap((entityId) => {
    const resolved = resolveEntityId(entityId, references, entities);
    return resolved ? [resolved] : [];
  }))];
}

export function missingEntityIds(references: Record<string, EntityReference>, entities: EntityRegistryEntry[]): string[] {
  return Object.keys(references).filter((entityId) => !resolveEntityId(entityId, references, entities));
}

export function captureConfiguredReferences(profile: HomeOSProfile, entities: EntityRegistryEntry[]): Record<string, EntityReference> {
  const configuredIds = new Set([
    ...Object.keys(profile.entityOverrides),
    ...profile.groups.flatMap((group) => group.entityIds),
    ...Object.values(profile.apps).flatMap((app) => [...app.explicitEntities, ...app.excludedEntities]),
  ]);
  const references = { ...profile.entityReferences };
  configuredIds.forEach((configuredId) => {
    const entity = entities.find((item) => item.entity_id === configuredId);
    if (entity) references[configuredId] = captureReference(entity);
  });
  return references;
}
