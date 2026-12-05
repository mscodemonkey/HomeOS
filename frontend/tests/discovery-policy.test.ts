import { describe, expect, it } from "vitest";
import type { AppDiscoveryConfig } from "../src/core/services/adapter";
import { isIncluded, type DiscoveryCandidate } from "../src/core/discovery/policy";

const entity: DiscoveryCandidate = { entityId: "light.kitchen", domain: "light", areaId: "kitchen", floorId: "ground", labelIds: ["evening"], deviceClass: "light", capabilities: ["on_off", "brightness"], compatible: true };
const base: AppDiscoveryConfig = { inclusionMode: "automatic", explicitEntities: [], excludedEntities: [], rules: [] };

describe("discovery policy", () => {
  it("automatically includes compatible entities", () => expect(isIncluded(entity, base)).toBe(true));
  it("lets explicit exclusion override automatic, rules and explicit inclusion", () => expect(isIncluded(entity, { ...base, explicitEntities: [entity.entityId], excludedEntities: [entity.entityId] })).toBe(false));
  it("requires explicit selection in manual mode", () => {
    expect(isIncluded(entity, { ...base, inclusionMode: "manual" })).toBe(false);
    expect(isIncluded(entity, { ...base, inclusionMode: "manual", explicitEntities: [entity.entityId] })).toBe(true);
  });
  it("matches all populated dimensions of a rule", () => {
    const rule = { id: "ground-lights", areaIds: ["kitchen"], floorIds: ["ground"], labelIds: ["evening"], domains: ["light"], deviceClasses: [], capabilities: ["brightness"] };
    expect(isIncluded(entity, { ...base, inclusionMode: "rules", rules: [rule] })).toBe(true);
    expect(isIncluded({ ...entity, areaId: "bedroom" }, { ...base, inclusionMode: "rules", rules: [rule] })).toBe(false);
  });
  it("requires every selected capability", () => {
    const rule = { id: "colour-lights", areaIds: [], floorIds: [], labelIds: [], domains: ["light"], deviceClasses: [], capabilities: ["brightness", "colour"] };
    expect(isIncluded(entity, { ...base, inclusionMode: "rules", rules: [rule] })).toBe(false);
    expect(isIncluded({ ...entity, capabilities: [...entity.capabilities, "colour"] }, { ...base, inclusionMode: "rules", rules: [rule] })).toBe(true);
  });
  it("never automatically includes incompatible entities", () => expect(isIncluded({ ...entity, compatible: false }, base)).toBe(false));
});
