import { useEffect, useMemo, useState } from "react";
import type { AppDiscoveryConfig, ConfigurationEnvelope, HomeAssistantAdapter, HomeOSGroup, HomeOSProfile } from "../services/adapter";
import type { EntityRegistryEntry, RegistrySnapshot } from "../../types/home-assistant";
import { appRegistry } from "../../apps/registry";
import { isIncluded, type DiscoveryCandidate } from "./policy";
import { capabilityLabels, resolveCapabilities } from "../capabilities/resolver";

type Filter = "all" | "included" | "excluded";

export function EntityManager({ adapter, onBack }: { adapter: HomeAssistantAdapter; onBack: () => void }) {
  const [envelope, setEnvelope] = useState<ConfigurationEnvelope>();
  const [registries, setRegistries] = useState<RegistrySnapshot>();
  const [isAdmin, setIsAdmin] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [message, setMessage] = useState("Loading entities…");
  const [groupName, setGroupName] = useState("");
  const [domainFilter, setDomainFilter] = useState("");
  const [areaFilter, setAreaFilter] = useState("");
  const [floorFilter, setFloorFilter] = useState("");
  const [labelFilter, setLabelFilter] = useState("");
  const [deviceClassFilter, setDeviceClassFilter] = useState("");
  const [capabilityFilter, setCapabilityFilter] = useState("");
  const [appId, setAppId] = useState("lights");

  useEffect(() => {
    Promise.all([adapter.getConfiguration(), adapter.getRegistries(), adapter.getInfo()])
      .then(([config, registry, info]) => { setEnvelope(config); setRegistries(registry); setIsAdmin(info.isAdmin); setMessage("Ready"); })
      .catch((error: unknown) => setMessage(`Could not load entity management: ${String(error)}`));
  }, [adapter]);

  const profile = envelope?.configuration.profiles[envelope.configuration.activeProfileId];
  const entities = useMemo(() => {
    if (!registries || !profile) return [];
    const byOrder = [...registries.entities].sort((a, b) => (profile.entityOverrides[a.entity_id]?.order ?? Number.MAX_SAFE_INTEGER) - (profile.entityOverrides[b.entity_id]?.order ?? Number.MAX_SAFE_INTEGER) || a.entity_id.localeCompare(b.entity_id));
    return byOrder.filter((entity) => {
      const included = profile.entityOverrides[entity.entity_id]?.included ?? true;
      const name = displayName(entity, profile).toLowerCase();
      const metadata = getMetadata(entity, registries, adapter);
      return (filter === "all" || (filter === "included" ? included : !included)) && (!query || name.includes(query.toLowerCase()) || entity.entity_id.includes(query.toLowerCase())) && (!domainFilter || metadata.domain === domainFilter) && (!areaFilter || metadata.areaId === areaFilter) && (!floorFilter || metadata.floorId === floorFilter) && (!labelFilter || metadata.labelIds.includes(labelFilter)) && (!deviceClassFilter || metadata.deviceClass === deviceClassFilter) && (!capabilityFilter || metadata.capabilities.includes(capabilityFilter));
    });
  }, [adapter, areaFilter, capabilityFilter, deviceClassFilter, domainFilter, filter, floorFilter, labelFilter, profile, query, registries]);

  const selectedApp = appRegistry.find((app) => app.id === appId)!;
  const appConfig: AppDiscoveryConfig = profile?.apps[appId] ?? { inclusionMode: "automatic", explicitEntities: [], excludedEntities: [], rules: [] };
  const rulePreview = registries && profile ? registries.entities.filter((entity) => isIncluded({ ...getMetadata(entity, registries, adapter), compatible: selectedApp.domains.length === 0 || selectedApp.domains.includes(entity.entity_id.split(".")[0] ?? "") }, appConfig)).length : 0;

  const updateProfile = (nextProfile: HomeOSProfile) => {
    if (!envelope) return;
    setEnvelope({ ...envelope, configuration: { ...envelope.configuration, profiles: { ...envelope.configuration.profiles, [nextProfile.id]: nextProfile } } });
  };

  const updateEntity = (entityId: string, patch: Partial<{ included: boolean; displayName: string; order: number }>) => {
    if (!profile) return;
    const current = profile.entityOverrides[entityId] ?? { included: true, order: Object.keys(profile.entityOverrides).length };
    updateProfile({ ...profile, entityOverrides: { ...profile.entityOverrides, [entityId]: { ...current, ...patch } } });
  };

  const move = (entityId: string, direction: -1 | 1) => {
    const index = entities.findIndex((entity) => entity.entity_id === entityId);
    const swap = entities[index + direction];
    if (!profile || index < 0 || !swap) return;
    updateEntity(entityId, { order: index + direction });
    const next = { ...profile, entityOverrides: { ...profile.entityOverrides } };
    next.entityOverrides[swap.entity_id] = { ...(next.entityOverrides[swap.entity_id] ?? { included: true, order: index + direction }), order: index };
    updateProfile(next);
  };

  const addGroup = () => {
    if (!profile || !groupName.trim()) return;
    const id = `group-${crypto.randomUUID()}`;
    updateProfile({ ...profile, groups: [...profile.groups, { id, name: groupName.trim(), entityIds: [] }] });
    setGroupName("");
  };

  const bulkSet = (included: boolean) => {
    if (!profile) return;
    const overrides = { ...profile.entityOverrides };
    entities.forEach((entity, index) => { overrides[entity.entity_id] = { ...(overrides[entity.entity_id] ?? { order: index }), included }; });
    updateProfile({ ...profile, entityOverrides: overrides });
  };

  const updateApp = (patch: Partial<AppDiscoveryConfig>) => {
    if (!profile) return;
    updateProfile({ ...profile, apps: { ...profile.apps, [appId]: { ...appConfig, ...patch } } });
  };

  const addRuleFromFilters = () => {
    if (!profile) return;
    const rule = { id: `rule-${crypto.randomUUID()}`, areaIds: areaFilter ? [areaFilter] : [], floorIds: floorFilter ? [floorFilter] : [], labelIds: labelFilter ? [labelFilter] : [], domains: domainFilter ? [domainFilter] : [...selectedApp.domains], deviceClasses: deviceClassFilter ? [deviceClassFilter] : [], capabilities: capabilityFilter ? [capabilityFilter] : [] };
    updateApp({ inclusionMode: "rules", rules: [...appConfig.rules, rule] });
  };

  const setFilteredForApp = (action: "select" | "exclude") => {
    const ids = entities.map((entity) => entity.entity_id);
    if (action === "select") {
      updateApp({ explicitEntities: unique([...appConfig.explicitEntities, ...ids]), excludedEntities: appConfig.excludedEntities.filter((id) => !ids.includes(id)) });
    } else {
      updateApp({ excludedEntities: unique([...appConfig.excludedEntities, ...ids]), explicitEntities: appConfig.explicitEntities.filter((id) => !ids.includes(id)) });
    }
  };

  const toggleMembership = (group: HomeOSGroup, entityId: string) => {
    if (!profile) return;
    const entityIds = group.entityIds.includes(entityId) ? group.entityIds.filter((id) => id !== entityId) : [...group.entityIds, entityId];
    updateProfile({ ...profile, groups: profile.groups.map((item) => item.id === group.id ? { ...item, entityIds } : item) });
  };

  const save = async () => {
    if (!envelope || !isAdmin) return;
    setMessage("Saving…");
    try { const saved = await adapter.saveConfiguration(envelope.revision, envelope.configuration); setEnvelope(saved); setMessage(`Saved revision ${saved.revision}.`); }
    catch (error) { setMessage(`Save failed: ${String(error)}`); }
  };

  return (
    <main className="manager-shell" id="homeos-content">
      <button type="button" className="back-button" onClick={onBack}>‹ Home</button>
      <header className="hero"><p className="eyebrow">Phase 2</p><h1>Manage entities</h1><p>Organise HomeOS without changing the Home Assistant registry.</p></header>
      <p className="manager-status" role="status">{message}{!isAdmin && envelope ? " · Read-only for non-admin users." : ""}</p>
      <section className="manager-tools" aria-label="Entity filters">
        <label>Search<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name or entity ID" /></label>
        <div className="segmented">{(["all", "included", "excluded"] as Filter[]).map((value) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div>
        <label>Domain<select value={domainFilter} onChange={(event) => setDomainFilter(event.target.value)}><option value="">All domains</option>{unique(registries?.entities.map((entity) => entity.entity_id.split(".")[0] ?? "") ?? []).map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Area<select value={areaFilter} onChange={(event) => setAreaFilter(event.target.value)}><option value="">All areas</option>{registries?.areas.map((area) => <option key={area.area_id} value={area.area_id}>{area.name ?? area.area_id}</option>)}</select></label>
        <label>Floor<select value={floorFilter} onChange={(event) => setFloorFilter(event.target.value)}><option value="">All floors</option>{registries?.floors.map((floor) => <option key={floor.floor_id} value={floor.floor_id}>{floor.name ?? floor.floor_id}</option>)}</select></label>
        <label>Label<select value={labelFilter} onChange={(event) => setLabelFilter(event.target.value)}><option value="">All labels</option>{registries?.labels.map((label) => <option key={label.label_id} value={label.label_id}>{label.name ?? label.label_id}</option>)}</select></label>
        <label>Device class<select value={deviceClassFilter} onChange={(event) => setDeviceClassFilter(event.target.value)}><option value="">All device classes</option>{unique(adapter.getStates().map((entity) => typeof entity.attributes.device_class === "string" ? entity.attributes.device_class : "")).map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Capability<select value={capabilityFilter} onChange={(event) => setCapabilityFilter(event.target.value)}><option value="">All capabilities</option>{Object.entries(capabilityLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <div className="bulk-actions"><button type="button" onClick={() => bulkSet(true)} disabled={!isAdmin || entities.length === 0}>Include filtered</button><button type="button" onClick={() => bulkSet(false)} disabled={!isAdmin || entities.length === 0}>Exclude filtered</button></div>
      </section>
      {profile && <section className="policy-editor"><div><p className="eyebrow">App discovery</p><h2>Inclusion policy</h2></div><label>App<select value={appId} onChange={(event) => setAppId(event.target.value)}>{appRegistry.filter((app) => app.id !== "settings").map((app) => <option value={app.id} key={app.id}>{app.name}</option>)}</select></label><label>Mode<select value={appConfig.inclusionMode} onChange={(event) => updateApp({ inclusionMode: event.target.value as AppDiscoveryConfig["inclusionMode"] })} disabled={!isAdmin}><option value="automatic">Automatic</option><option value="manual">Manual</option><option value="rules">Rules</option></select></label><div className="rule-preview"><strong>{rulePreview}</strong><span>entities currently resolve into {selectedApp.name}</span></div><button type="button" onClick={addRuleFromFilters} disabled={!isAdmin}>Add rule from current filters</button><div className="app-bulk"><button type="button" onClick={() => setFilteredForApp("select")} disabled={!isAdmin}>Select filtered for app</button><button type="button" onClick={() => setFilteredForApp("exclude")} disabled={!isAdmin}>Exclude filtered from app</button></div>{appConfig.rules.length > 0 && <ul>{appConfig.rules.map((rule) => <li key={rule.id}>{[...rule.domains, ...rule.areaIds, ...rule.floorIds, ...rule.labelIds, ...rule.deviceClasses, ...rule.capabilities].join(" · ") || "All compatible entities"}</li>)}</ul>}<p>Explicit exclusions always override rules and manual selections.</p></section>}
      {profile && <section className="group-editor"><div><p className="eyebrow">Virtual groups</p><h2>Independent HomeOS groups</h2></div><div className="group-create"><input aria-label="New group name" value={groupName} onChange={(event) => setGroupName(event.target.value)} placeholder="e.g. Evening" disabled={!isAdmin} /><button type="button" onClick={addGroup} disabled={!isAdmin || !groupName.trim()}>Add group</button></div>{profile.groups.map((group) => <details key={group.id}><summary>{group.name} <span>{group.entityIds.length}</span></summary><div className="membership-grid">{entities.slice(0, 100).map((entity) => <label key={entity.entity_id}><input type="checkbox" checked={group.entityIds.includes(entity.entity_id)} onChange={() => toggleMembership(group, entity.entity_id)} disabled={!isAdmin} />{displayName(entity, profile)}</label>)}</div></details>)}</section>}
      <section className="entity-list" aria-label="Entities">
        {entities.length === 0 && <p className="empty-state">No entities match these filters.</p>}
        {entities.slice(0, 250).map((entity, index) => {
          const override = profile?.entityOverrides[entity.entity_id]; const included = override?.included ?? true;
          return <article className={`entity-row ${included ? "" : "excluded"}`} key={entity.entity_id}><div className="entity-identity"><strong>{displayName(entity, profile)}</strong><code>{entity.entity_id}</code></div><label className="rename">HomeOS name<input value={override?.displayName ?? ""} onChange={(event) => updateEntity(entity.entity_id, { displayName: event.target.value })} placeholder="Use HA name" disabled={!isAdmin} /></label><button type="button" className="include-button" aria-pressed={included} onClick={() => updateEntity(entity.entity_id, { included: !included })} disabled={!isAdmin}>{included ? "Included" : "Excluded"}</button><div className="reorder"><button type="button" aria-label={`Move ${displayName(entity, profile)} up`} onClick={() => move(entity.entity_id, -1)} disabled={!isAdmin || index === 0}>↑</button><button type="button" aria-label={`Move ${displayName(entity, profile)} down`} onClick={() => move(entity.entity_id, 1)} disabled={!isAdmin || index === entities.length - 1}>↓</button></div></article>;
        })}
      </section>
      <div className="save-bar"><span>{entities.length} shown{registries && registries.entities.length > 250 ? " · first 250 rendered" : ""}</span><button type="button" onClick={save} disabled={!isAdmin || !envelope}>Save changes</button></div>
    </main>
  );
}

function displayName(entity: EntityRegistryEntry, profile: HomeOSProfile | undefined): string {
  return profile?.entityOverrides[entity.entity_id]?.displayName || entity.name || entity.original_name || entity.entity_id;
}

function unique(values: string[]): string[] { return [...new Set(values.filter(Boolean))].sort(); }

function getMetadata(entity: EntityRegistryEntry, registries: RegistrySnapshot, adapter: HomeAssistantAdapter): Omit<DiscoveryCandidate, "compatible"> {
  const device = registries.devices.find((item) => item.id === entity.device_id);
  const areaId = entity.area_id ?? device?.area_id ?? undefined;
  const area = registries.areas.find((item) => item.area_id === areaId);
  const state = adapter.getEntity(entity.entity_id);
  const deviceClass = typeof state?.attributes.device_class === "string" ? state.attributes.device_class : undefined;
  return {
    entityId: entity.entity_id,
    domain: entity.entity_id.split(".")[0] ?? "",
    labelIds: unique([...(entity.labels ?? []), ...(device?.labels ?? [])]),
    ...(areaId ? { areaId } : {}),
    ...(area?.floor_id ? { floorId: area.floor_id } : {}),
    ...(deviceClass ? { deviceClass } : {}),
    capabilities: resolveCapabilities(state),
  };
}
