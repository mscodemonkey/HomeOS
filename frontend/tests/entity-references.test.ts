import { describe, expect, it } from "vitest";
import { captureConfiguredReferences, captureReference, configurationKeyForEntity, missingEntityIds, resolveEntityId } from "../src/core/discovery/references";
import type { HomeOSProfile } from "../src/core/services/adapter";
import type { EntityRegistryEntry } from "../src/types/home-assistant";

const original: EntityRegistryEntry = { entity_id: "light.old_name", platform: "hue", unique_id: "stable-123" };
const renamed: EntityRegistryEntry = { entity_id: "light.new_name", platform: "hue", unique_id: "stable-123" };

describe("stable entity references", () => {
  it("captures the entity ID with its stable registry identity", () => {
    expect(captureReference(original)).toEqual({ entityId: "light.old_name", platform: "hue", uniqueId: "stable-123" });
  });

  it("resolves a renamed entity without changing the configuration key", () => {
    const references = { "light.old_name": captureReference(original) };
    expect(resolveEntityId("light.old_name", references, [renamed])).toBe("light.new_name");
    expect(configurationKeyForEntity(renamed, references)).toBe("light.old_name");
  });

  it("keeps deleted entities identifiable as missing", () => {
    const references = { "light.old_name": captureReference(original) };
    expect(missingEntityIds(references, [])).toEqual(["light.old_name"]);
  });

  it("does not guess when stable registry identity is unavailable", () => {
    const references = { "light.old_name": { entityId: "light.old_name" } };
    expect(resolveEntityId("light.old_name", references, [renamed])).toBeUndefined();
  });

  it("backfills references for existing configured selections", () => {
    const profile: HomeOSProfile = { id: "default", name: "Home", newDevicePolicy: "ask", discoveryInitialized: true, knownEntities: [], entityOverrides: { "light.old_name": { included: false, order: 0 } }, entityReferences: {}, groups: [], apps: {}, appearance: { wallpaper: "default-blue", iconSize: "medium", showLabels: true, badgesEnabled: true, badgeApps: {} }, homeScreen: { pages: [{ id: "main", name: "Home", items: [] }], dock: [] }, controlCentre: { items: [] } };
    expect(captureConfiguredReferences(profile, [original])).toEqual({ "light.old_name": captureReference(original) });
  });

  it("lets an explicit replacement inherit the missing configuration key", () => {
    const replacement: EntityRegistryEntry = { entity_id: "light.replacement", platform: "hue", unique_id: "stable-999" };
    const references = { "light.old_name": captureReference(replacement) };
    expect(resolveEntityId("light.old_name", references, [replacement])).toBe("light.replacement");
    expect(configurationKeyForEntity(replacement, references)).toBe("light.old_name");
  });
});
