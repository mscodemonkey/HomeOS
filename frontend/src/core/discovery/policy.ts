import type { AppDiscoveryConfig } from "../services/adapter";

export interface DiscoveryCandidate {
  entityId: string;
  domain: string;
  areaId?: string;
  floorId?: string;
  labelIds: string[];
  deviceClass?: string;
  capabilities: string[];
  compatible: boolean;
}

export function isIncluded(candidate: DiscoveryCandidate, config: AppDiscoveryConfig): boolean {
  if (config.excludedEntities.includes(candidate.entityId)) return false;
  if (config.explicitEntities.includes(candidate.entityId)) return true;
  if (!candidate.compatible) return false;
  if (config.inclusionMode === "automatic") return true;
  if (config.inclusionMode === "manual") return false;
  return config.rules.some((rule) =>
    matches(rule.areaIds, candidate.areaId) &&
    matches(rule.floorIds, candidate.floorId) &&
    intersects(rule.labelIds, candidate.labelIds) &&
    matches(rule.domains, candidate.domain) &&
    matches(rule.deviceClasses, candidate.deviceClass) &&
    containsAll(rule.capabilities, candidate.capabilities),
  );
}

function containsAll(required: string[], actual: string[]): boolean {
  return required.every((value) => actual.includes(value));
}

function matches(allowed: string[], actual: string | undefined): boolean {
  return allowed.length === 0 || (actual !== undefined && allowed.includes(actual));
}

function intersects(allowed: string[], actual: string[]): boolean {
  return allowed.length === 0 || actual.some((value) => allowed.includes(value));
}
