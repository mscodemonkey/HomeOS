import { describe, expect, it } from "vitest";
import { acknowledgeEntity, reconcileDiscovery } from "../src/core/discovery/new-devices";
import type { HomeOSProfile } from "../src/core/services/adapter";
import type { EntityRegistryEntry } from "../src/types/home-assistant";

const original: EntityRegistryEntry = { entity_id: "light.hall", platform: "hue", unique_id: "hue-1" };
const added: EntityRegistryEntry = { entity_id: "switch.pump", platform: "shelly", unique_id: "shelly-1" };

function profile(patch: Partial<HomeOSProfile> = {}): HomeOSProfile {
  return { id: "default", name: "Home", newDevicePolicy: "ask", discoveryInitialized: false, knownEntities: [], entityOverrides: {}, entityReferences: {}, groups: [], apps: {}, appearance: { wallpaper: "default-blue", iconSize: "medium", showLabels: true, badgesEnabled: true, badgeApps: {} }, homeScreen: { pages: [{ id: "main", name: "Home", items: [] }], dock: [] }, controlCentre: { items: [] }, ...patch };
}

describe("new-device policy", () => {
  it("baselines the first registry snapshot without treating entities as new", () => {
    const result = reconcileDiscovery(profile(), [original, added]);
    expect(result.newEntityIds).toEqual([]);
    expect(result.profile.discoveryInitialized).toBe(true);
    expect(result.profile.knownEntities).toHaveLength(2);
    expect(result.profile.entityOverrides).toEqual({});
  });

  it("asks about only subsequent entities without changing existing configuration", () => {
    const existing = profile({ discoveryInitialized: true, knownEntities: [{ entityId: original.entity_id, platform: "hue", uniqueId: "hue-1" }], entityOverrides: { "light.hall": { included: false, order: 0 } } });
    const result = reconcileDiscovery(existing, [original, added]);
    expect(result.newEntityIds).toEqual([added.entity_id]);
    expect(result.profile).toBe(existing);
  });

  it("automatically acknowledges new entities without creating overrides", () => {
    const result = reconcileDiscovery(profile({ discoveryInitialized: true, newDevicePolicy: "auto_include", knownEntities: [{ entityId: original.entity_id }] }), [original, added]);
    expect(result.newEntityIds).toEqual([]);
    expect(result.profile.knownEntities).toHaveLength(2);
    expect(result.profile.entityOverrides).toEqual({});
  });

  it("keeps subsequent entities excluded while preserving stable-key overrides", () => {
    const existing = profile({
      discoveryInitialized: true,
      newDevicePolicy: "keep_excluded",
      knownEntities: [{ entityId: original.entity_id }],
      entityOverrides: { "switch.old_pump": { included: true, order: 3 } },
      entityReferences: { "switch.old_pump": { entityId: "switch.old_pump", platform: "shelly", uniqueId: "shelly-1" } },
    });
    const result = reconcileDiscovery(existing, [original, added]);
    expect(result.profile.entityOverrides["switch.old_pump"]).toEqual({ included: true, order: 3 });
    expect(result.profile.entityOverrides[added.entity_id]).toBeUndefined();
    expect(result.profile.knownEntities).toHaveLength(2);
  });

  it("does not treat a renamed stable entity as new", () => {
    const renamed = { ...original, entity_id: "light.entry" };
    const result = reconcileDiscovery(profile({ discoveryInitialized: true, knownEntities: [{ entityId: original.entity_id, platform: "hue", uniqueId: "hue-1" }] }), [renamed]);
    expect(result.newEntityIds).toEqual([]);
  });

  it("records an explicit decision and retains unrelated configuration", () => {
    const existing = profile({ discoveryInitialized: true, groups: [{ id: "evening", name: "Evening", entityIds: [] }] });
    const result = acknowledgeEntity(existing, added, false);
    expect(result.knownEntities).toContainEqual({ entityId: added.entity_id, platform: "shelly", uniqueId: "shelly-1" });
    expect(result.entityOverrides[added.entity_id]?.included).toBe(false);
    expect(result.groups).toEqual(existing.groups);
  });
});
