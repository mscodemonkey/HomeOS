import type { EntityReference, HomeOSProfile } from "../services/adapter";
import type { EntityRegistryEntry } from "../../types/home-assistant";
import { captureReference, configurationKeyForEntity } from "./references";

export interface DiscoveryResult {
  profile: HomeOSProfile;
  newEntityIds: string[];
}

export function reconcileDiscovery(profile: HomeOSProfile, entities: EntityRegistryEntry[]): DiscoveryResult {
  if (!profile.discoveryInitialized) {
    return { profile: { ...profile, discoveryInitialized: true, knownEntities: entities.map(captureReference) }, newEntityIds: [] };
  }

  const newEntities = entities.filter((entity) => !profile.knownEntities.some((reference) => sameIdentity(reference, entity)));
  if (profile.newDevicePolicy === "ask") return { profile, newEntityIds: newEntities.map((entity) => entity.entity_id) };

  const knownEntities = appendKnown(profile.knownEntities, newEntities);
  if (profile.newDevicePolicy === "auto_include") return { profile: { ...profile, knownEntities }, newEntityIds: [] };

  const entityOverrides = { ...profile.entityOverrides };
  const entityReferences = { ...profile.entityReferences };
  newEntities.forEach((entity) => {
    const configuredId = configurationKeyForEntity(entity, entityReferences);
    if (!entityOverrides[configuredId]) entityOverrides[configuredId] = { included: false, order: Object.keys(entityOverrides).length };
    entityReferences[configuredId] = captureReference(entity);
  });
  return { profile: { ...profile, knownEntities, entityOverrides, entityReferences }, newEntityIds: [] };
}

export function acknowledgeEntity(profile: HomeOSProfile, entity: EntityRegistryEntry, included: boolean): HomeOSProfile {
  const configuredId = configurationKeyForEntity(entity, profile.entityReferences);
  const current = profile.entityOverrides[configuredId] ?? { order: Object.keys(profile.entityOverrides).length, included };
  return {
    ...profile,
    knownEntities: appendKnown(profile.knownEntities, [entity]),
    entityOverrides: { ...profile.entityOverrides, [configuredId]: { ...current, included } },
    entityReferences: { ...profile.entityReferences, [configuredId]: captureReference(entity) },
  };
}

function appendKnown(known: EntityReference[], entities: EntityRegistryEntry[]): EntityReference[] {
  const next = [...known];
  entities.forEach((entity) => { if (!next.some((reference) => sameIdentity(reference, entity))) next.push(captureReference(entity)); });
  return next;
}

function sameIdentity(reference: EntityReference, entity: EntityRegistryEntry): boolean {
  if (reference.platform && reference.uniqueId && entity.platform && entity.unique_id) return reference.platform === entity.platform && reference.uniqueId === entity.unique_id;
  return reference.entityId === entity.entity_id;
}
