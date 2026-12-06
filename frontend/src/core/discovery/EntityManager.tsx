import { useEffect, useMemo, useState } from "react";
import type { AppDiscoveryConfig, ConfigurationEnvelope, HomeAssistantAdapter, HomeOSGroup, HomeOSProfile } from "../services/adapter";
import type { EntityRegistryEntry, RegistrySnapshot } from "../../types/home-assistant";
import { appRegistry } from "../../apps/registry";
import { isIncluded, type DiscoveryCandidate } from "./policy";
import { capabilityLabels, resolveCapabilities } from "../capabilities/resolver";
import { captureConfiguredReferences, captureReference, configurationKeyForEntity, missingEntityIds, resolveEntityIds } from "./references";
import { acknowledgeEntity, reconcileDiscovery } from "./new-devices";
import { VirtualList } from "../../components/VirtualList";
import { createLocalId } from "../ids/local-id";
import entityManagerStyles from "./entity-manager.css?inline";

type Filter = "all" | "included" | "excluded";
type AvailabilityFilter = "all" | "available" | "unavailable";

export function EntityManager({ adapter, onBack }: { adapter: HomeAssistantAdapter; onBack: () => void }) {
  const [envelope, setEnvelope] = useState<ConfigurationEnvelope>();
  const [registries, setRegistries] = useState<RegistrySnapshot>();
  const [isAdmin, setIsAdmin] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>("all");
  const [message, setMessage] = useState("Loading entities…");
  const [groupName, setGroupName] = useState("");
  const [domainFilter, setDomainFilter] = useState("");
  const [areaFilter, setAreaFilter] = useState("");
  const [floorFilter, setFloorFilter] = useState("");
  const [labelFilter, setLabelFilter] = useState("");
  const [deviceClassFilter, setDeviceClassFilter] = useState("");
  const [capabilityFilter, setCapabilityFilter] = useState("");
  const [appId, setAppId] = useState("lights");
  const [replacementChoices, setReplacementChoices] = useState<Record<string, string>>({});
  const [newEntityIds, setNewEntityIds] = useState<string[]>([]);

  useEffect(() => {
    Promise.all([adapter.getConfiguration(), adapter.getRegistries(), adapter.getInfo()])
      .then(([config, registry, info]) => {
        const activeProfile = config.configuration.profiles[config.configuration.activeProfileId];
        const withReferences = activeProfile ? { ...activeProfile, entityReferences: captureConfiguredReferences(activeProfile, registry.entities) } : undefined;
        const discovery = withReferences ? reconcileDiscovery(withReferences, registry.entities) : undefined;
        const nextConfig = discovery ? { ...config, configuration: { ...config.configuration, profiles: { ...config.configuration.profiles, [discovery.profile.id]: discovery.profile } } } : config;
        setNewEntityIds(discovery?.newEntityIds ?? []);
        setEnvelope(nextConfig); setRegistries(registry); setIsAdmin(info.isAdmin); setMessage("Ready");
      })
      .catch((error: unknown) => setMessage(`Could not load entity management: ${String(error)}`));
  }, [adapter]);

  const profile = envelope?.configuration.profiles[envelope.configuration.activeProfileId];
  const defaultEntityOrder = useMemo(() => new Map(
    [...(registries?.entities ?? [])]
      .sort((a, b) => a.entity_id.localeCompare(b.entity_id))
      .map((entity, index) => [entity.entity_id, index]),
  ), [registries]);
  const entities = useMemo(() => {
    if (!registries || !profile) return [];
    const byOrder = [...registries.entities].sort((a, b) => (entityOverride(a, profile)?.order ?? defaultEntityOrder.get(a.entity_id) ?? 0) - (entityOverride(b, profile)?.order ?? defaultEntityOrder.get(b.entity_id) ?? 0) || a.entity_id.localeCompare(b.entity_id));
    return byOrder.filter((entity) => {
      const included = isEntityIncluded(entity, profile, newEntityIds);
      const name = displayName(entity, profile).toLowerCase();
      const metadata = getMetadata(entity, registries, adapter);
      const unavailable = adapter.getEntity(entity.entity_id)?.state === "unavailable";
      return (filter === "all" || (filter === "included" ? included : !included)) && (availabilityFilter === "all" || (availabilityFilter === "unavailable" ? unavailable : !unavailable)) && (!query || name.includes(query.toLowerCase()) || entity.entity_id.includes(query.toLowerCase())) && (!domainFilter || metadata.domain === domainFilter) && (!areaFilter || metadata.areaId === areaFilter) && (!floorFilter || metadata.floorId === floorFilter) && (!labelFilter || metadata.labelIds.includes(labelFilter)) && (!deviceClassFilter || metadata.deviceClass === deviceClassFilter) && (!capabilityFilter || metadata.capabilities.includes(capabilityFilter));
    });
  }, [adapter, areaFilter, availabilityFilter, capabilityFilter, defaultEntityOrder, deviceClassFilter, domainFilter, filter, floorFilter, labelFilter, newEntityIds, profile, query, registries]);

  const selectedApp = appRegistry.find((app) => app.id === appId)!;
  const appConfig: AppDiscoveryConfig = profile?.apps[appId] ?? { inclusionMode: "automatic", explicitEntities: [], excludedEntities: [], rules: [] };
  const resolvedAppConfig = registries && profile ? { ...appConfig, explicitEntities: resolveEntityIds(appConfig.explicitEntities, profile.entityReferences, registries.entities), excludedEntities: resolveEntityIds(appConfig.excludedEntities, profile.entityReferences, registries.entities) } : appConfig;
  const rulePreview = registries && profile ? registries.entities.filter((entity) => isIncluded({ ...getMetadata(entity, registries, adapter), compatible: selectedApp.domains.length === 0 || selectedApp.domains.includes(entity.entity_id.split(".")[0] ?? "") }, resolvedAppConfig)).length : 0;
  const missingIds = registries && profile ? missingEntityIds(profile.entityReferences, registries.entities) : [];
  const virtualListResetKey = [query, filter, availabilityFilter, domainFilter, areaFilter, floorFilter, labelFilter, deviceClassFilter, capabilityFilter].join("|");

  const updateProfile = (nextProfile: HomeOSProfile) => {
    if (!envelope) return;
    setEnvelope({ ...envelope, configuration: { ...envelope.configuration, profiles: { ...envelope.configuration.profiles, [nextProfile.id]: nextProfile } } });
  };

  const updateEntity = (entityId: string, patch: Partial<{ included: boolean; displayName: string; order: number }>) => {
    if (!profile || !registries) return;
    const entity = registries.entities.find((item) => item.entity_id === entityId);
    if (!entity) return;
    const configuredId = configurationKeyForEntity(entity, profile.entityReferences);
    const current = profile.entityOverrides[configuredId] ?? { included: true, order: Object.keys(profile.entityOverrides).length };
    updateProfile({ ...profile, entityOverrides: { ...profile.entityOverrides, [configuredId]: { ...current, ...patch } }, entityReferences: { ...profile.entityReferences, [configuredId]: captureReference(entity) } });
  };

  const move = (entityId: string, direction: -1 | 1) => {
    const index = entities.findIndex((entity) => entity.entity_id === entityId);
    const entity = entities[index];
    const swap = entities[index + direction];
    if (!profile || !entity || index < 0 || !swap) return;
    const next = { ...profile, entityOverrides: { ...profile.entityOverrides } };
    const entityIdKey = configurationKeyForEntity(entity, profile.entityReferences);
    const swapId = configurationKeyForEntity(swap, profile.entityReferences);
    const entityOrder = next.entityOverrides[entityIdKey]?.order ?? defaultEntityOrder.get(entity.entity_id) ?? index;
    const swapOrder = next.entityOverrides[swapId]?.order ?? defaultEntityOrder.get(swap.entity_id) ?? index + direction;
    next.entityOverrides[entityIdKey] = { ...(next.entityOverrides[entityIdKey] ?? { included: true, order: entityOrder }), order: swapOrder };
    next.entityOverrides[swapId] = { ...(next.entityOverrides[swapId] ?? { included: true, order: swapOrder }), order: entityOrder };
    next.entityReferences = { ...next.entityReferences, [entityIdKey]: captureReference(entity), [swapId]: captureReference(swap) };
    updateProfile(next);
  };

  const addGroup = () => {
    if (!profile || !groupName.trim()) return;
    const id = createLocalId("group");
    updateProfile({ ...profile, groups: [...profile.groups, { id, name: groupName.trim(), entityIds: [] }] });
    setGroupName("");
  };

  const renameGroup = (groupId: string, name: string) => {
    if (!profile) return;
    updateProfile({ ...profile, groups: profile.groups.map((group) => group.id === groupId ? { ...group, name } : group) });
  };

  const deleteGroup = (groupId: string) => {
    if (!profile) return;
    const groups = profile.groups.filter((group) => group.id !== groupId);
    const referenced = new Set([
      ...groups.flatMap((group) => group.entityIds),
      ...Object.keys(profile.entityOverrides),
      ...Object.values(profile.apps).flatMap((app) => [...app.explicitEntities, ...app.excludedEntities]),
    ]);
    const entityReferences = Object.fromEntries(Object.entries(profile.entityReferences).filter(([id]) => referenced.has(id)));
    updateProfile({ ...profile, groups, entityReferences });
  };

  const bulkSet = (included: boolean) => {
    if (!profile) return;
    const overrides = { ...profile.entityOverrides };
    const references = { ...profile.entityReferences };
    entities.forEach((entity, index) => { const configuredId = configurationKeyForEntity(entity, references); overrides[configuredId] = { ...(overrides[configuredId] ?? { order: index }), included }; references[configuredId] = captureReference(entity); });
    updateProfile({ ...profile, entityOverrides: overrides, entityReferences: references });
  };

  const updateApp = (patch: Partial<AppDiscoveryConfig>) => {
    if (!profile) return;
    updateProfile({ ...profile, apps: { ...profile.apps, [appId]: { ...appConfig, ...patch } } });
  };

  const resetOverride = (entity: EntityRegistryEntry) => {
    if (!profile) return;
    const configuredId = configurationKeyForEntity(entity, profile.entityReferences);
    const entityOverrides = { ...profile.entityOverrides };
    delete entityOverrides[configuredId];
    const referencedElsewhere = profile.groups.some((group) => group.entityIds.includes(configuredId)) || Object.values(profile.apps).some((app) => app.explicitEntities.includes(configuredId) || app.excludedEntities.includes(configuredId));
    const entityReferences = { ...profile.entityReferences };
    if (!referencedElsewhere) delete entityReferences[configuredId];
    updateProfile({ ...profile, entityOverrides, entityReferences });
  };

  const replaceMissingEntity = (configuredId: string) => {
    if (!profile || !registries) return;
    const replacementId = replacementChoices[configuredId];
    const replacement = registries.entities.find((entity) => entity.entity_id === replacementId);
    if (!replacement) return;
    updateProfile({ ...profile, entityReferences: { ...profile.entityReferences, [configuredId]: captureReference(replacement) } });
    setReplacementChoices((current) => { const next = { ...current }; delete next[configuredId]; return next; });
  };

  const changeNewDevicePolicy = (newDevicePolicy: HomeOSProfile["newDevicePolicy"]) => {
    if (!profile || !registries) return;
    const discovery = reconcileDiscovery({ ...profile, newDevicePolicy }, registries.entities);
    updateProfile(discovery.profile);
    setNewEntityIds(discovery.newEntityIds);
  };

  const decideNewEntity = (entityId: string, included: boolean) => {
    if (!profile || !registries) return;
    const entity = registries.entities.find((item) => item.entity_id === entityId);
    if (!entity) return;
    updateProfile(acknowledgeEntity(profile, entity, included));
    setNewEntityIds((current) => current.filter((id) => id !== entityId));
  };

  const addRuleFromFilters = () => {
    if (!profile) return;
    const rule = { id: createLocalId("rule"), areaIds: areaFilter ? [areaFilter] : [], floorIds: floorFilter ? [floorFilter] : [], labelIds: labelFilter ? [labelFilter] : [], domains: domainFilter ? [domainFilter] : [...selectedApp.domains], deviceClasses: deviceClassFilter ? [deviceClassFilter] : [], capabilities: capabilityFilter ? [capabilityFilter] : [] };
    updateApp({ inclusionMode: "rules", rules: [...appConfig.rules, rule] });
  };

  const setFilteredForApp = (action: "select" | "exclude") => {
    if (!profile) return;
    const ids = entities.map((entity) => configurationKeyForEntity(entity, profile.entityReferences));
    const references = { ...profile.entityReferences };
    entities.forEach((entity) => { references[configurationKeyForEntity(entity, references)] = captureReference(entity); });
    const nextApp = action === "select"
      ? { ...appConfig, explicitEntities: unique([...appConfig.explicitEntities, ...ids]), excludedEntities: appConfig.excludedEntities.filter((id) => !ids.includes(id)) }
      : { ...appConfig, excludedEntities: unique([...appConfig.excludedEntities, ...ids]), explicitEntities: appConfig.explicitEntities.filter((id) => !ids.includes(id)) };
    updateProfile({ ...profile, entityReferences: references, apps: { ...profile.apps, [appId]: nextApp } });
  };

  const toggleMembership = (group: HomeOSGroup, entityId: string) => {
    if (!profile || !registries) return;
    const entity = registries.entities.find((item) => item.entity_id === entityId);
    if (!entity) return;
    const configuredId = configurationKeyForEntity(entity, profile.entityReferences);
    const resolvedMembers = resolveEntityIds(group.entityIds, profile.entityReferences, registries.entities);
    const isMember = resolvedMembers.includes(entityId);
    const entityIds = isMember ? group.entityIds.filter((id) => id !== configuredId) : [...group.entityIds, configuredId];
    updateProfile({ ...profile, entityReferences: { ...profile.entityReferences, [configuredId]: captureReference(entity) }, groups: profile.groups.map((item) => item.id === group.id ? { ...item, entityIds } : item) });
  };

  const save = async () => {
    if (!envelope || !isAdmin) return;
    setMessage("Saving…");
    try { const saved = await adapter.saveConfiguration(envelope.revision, envelope.configuration); setEnvelope(saved); setMessage(`Saved revision ${saved.revision}.`); }
    catch (error) { setMessage(`Save failed: ${String(error)}`); }
  };

  return (
    <main className="manager-shell" id="homeos-content">
      <style data-homeos-styles="entity-manager">{entityManagerStyles}</style>
      <button type="button" className="back-button" onClick={onBack}>‹ Home</button>
      <header className="hero"><p className="eyebrow">Phase 2</p><h1>Manage entities</h1><p>Organise HomeOS without changing the Home Assistant registry.</p></header>
      <p className="manager-status" role="status">{message}{!isAdmin && envelope ? " · Read-only for non-admin users." : ""}</p>
      <section className="manager-tools" aria-label="Entity filters">
        <label>Search<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name or entity ID" /></label>
        <div className="segmented">{(["all", "included", "excluded"] as Filter[]).map((value) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div>
        <label>Availability<select value={availabilityFilter} onChange={(event) => setAvailabilityFilter(event.target.value as AvailabilityFilter)}><option value="all">All availability</option><option value="available">Available</option><option value="unavailable">Unavailable</option></select></label>
        <label>Domain<select value={domainFilter} onChange={(event) => setDomainFilter(event.target.value)}><option value="">All domains</option>{unique(registries?.entities.map((entity) => entity.entity_id.split(".")[0] ?? "") ?? []).map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Area<select value={areaFilter} onChange={(event) => setAreaFilter(event.target.value)}><option value="">All areas</option>{registries?.areas.map((area) => <option key={area.area_id} value={area.area_id}>{area.name ?? area.area_id}</option>)}</select></label>
        <label>Floor<select value={floorFilter} onChange={(event) => setFloorFilter(event.target.value)}><option value="">All floors</option>{registries?.floors.map((floor) => <option key={floor.floor_id} value={floor.floor_id}>{floor.name ?? floor.floor_id}</option>)}</select></label>
        <label>Label<select value={labelFilter} onChange={(event) => setLabelFilter(event.target.value)}><option value="">All labels</option>{registries?.labels.map((label) => <option key={label.label_id} value={label.label_id}>{label.name ?? label.label_id}</option>)}</select></label>
        <label>Device class<select value={deviceClassFilter} onChange={(event) => setDeviceClassFilter(event.target.value)}><option value="">All device classes</option>{unique(adapter.getStates().map((entity) => typeof entity.attributes.device_class === "string" ? entity.attributes.device_class : "")).map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Capability<select value={capabilityFilter} onChange={(event) => setCapabilityFilter(event.target.value)}><option value="">All capabilities</option>{Object.entries(capabilityLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <div className="bulk-actions"><button type="button" onClick={() => bulkSet(true)} disabled={!isAdmin || entities.length === 0}>Include filtered</button><button type="button" onClick={() => bulkSet(false)} disabled={!isAdmin || entities.length === 0}>Exclude filtered</button></div>
      </section>
      {profile && <section className="new-device-policy"><div><p className="eyebrow">Discovery</p><h2>New-device policy</h2></div><label>After initial discovery<select value={profile.newDevicePolicy} onChange={(event) => changeNewDevicePolicy(event.target.value as HomeOSProfile["newDevicePolicy"])} disabled={!isAdmin}><option value="auto_include">Auto include</option><option value="ask">Ask before including</option><option value="keep_excluded">Keep excluded until added</option></select></label><p>The first registry snapshot is included automatically. This policy applies only to entities discovered later and never resets existing overrides.</p>{newEntityIds.length > 0 && registries && <div className="new-entity-list"><strong>{newEntityIds.length} new {newEntityIds.length === 1 ? "entity" : "entities"} need a decision</strong>{newEntityIds.map((entityId) => { const entity = registries.entities.find((item) => item.entity_id === entityId); return entity ? <article key={entityId}><span>{displayName(entity, profile)}<code>{entityId}</code></span><button type="button" onClick={() => decideNewEntity(entityId, true)} disabled={!isAdmin}>Include</button><button type="button" onClick={() => decideNewEntity(entityId, false)} disabled={!isAdmin}>Keep excluded</button></article> : null; })}</div>}</section>}
      {profile && <section className="policy-editor"><div><p className="eyebrow">App discovery</p><h2>Inclusion policy</h2></div><label>App<select value={appId} onChange={(event) => setAppId(event.target.value)}>{appRegistry.filter((app) => app.id !== "settings").map((app) => <option value={app.id} key={app.id}>{app.name}</option>)}</select></label><label>Mode<select value={appConfig.inclusionMode} onChange={(event) => updateApp({ inclusionMode: event.target.value as AppDiscoveryConfig["inclusionMode"] })} disabled={!isAdmin}><option value="automatic">Automatic</option><option value="manual">Manual</option><option value="rules">Rules</option></select></label><div className="rule-preview"><strong>{rulePreview}</strong><span>entities currently resolve into {selectedApp.name}</span></div><button type="button" onClick={addRuleFromFilters} disabled={!isAdmin}>Add rule from current filters</button><div className="app-bulk"><button type="button" onClick={() => setFilteredForApp("select")} disabled={!isAdmin}>Select filtered for app</button><button type="button" onClick={() => setFilteredForApp("exclude")} disabled={!isAdmin}>Exclude filtered from app</button></div>{appConfig.rules.length > 0 && <ul>{appConfig.rules.map((rule) => <li key={rule.id}>{[...rule.domains, ...rule.areaIds, ...rule.floorIds, ...rule.labelIds, ...rule.deviceClasses, ...rule.capabilities].join(" · ") || "All compatible entities"}</li>)}</ul>}<p>Explicit exclusions always override rules and manual selections.</p></section>}
      {profile && <section className="group-editor"><div><p className="eyebrow">Virtual groups</p><h2>Independent HomeOS groups</h2></div><div className="group-create"><input aria-label="New group name" value={groupName} onChange={(event) => setGroupName(event.target.value)} placeholder="e.g. Evening" disabled={!isAdmin} /><button type="button" onClick={addGroup} disabled={!isAdmin || !groupName.trim()}>Add group</button></div>{profile.groups.map((group) => <details key={group.id}><summary>{group.name} <span>{group.entityIds.length}</span></summary><div className="group-actions"><label>Group name<input aria-label={`Name for ${group.name}`} value={group.name} onChange={(event) => renameGroup(group.id, event.target.value)} disabled={!isAdmin} /></label><button type="button" onClick={() => deleteGroup(group.id)} disabled={!isAdmin}>Delete group</button></div><VirtualList key={`${group.id}-${virtualListResetKey}`} className="membership-grid" items={entities} itemHeight={48} height={280} ariaLabel={`${group.name} entity membership`} getKey={(entity) => entity.entity_id} renderItem={(entity) => <label><input type="checkbox" checked={Boolean(registries && resolveEntityIds(group.entityIds, profile.entityReferences, registries.entities).includes(entity.entity_id))} onChange={() => toggleMembership(group, entity.entity_id)} disabled={!isAdmin} />{displayName(entity, profile)}</label>} /></details>)}</section>}
      {missingIds.length > 0 && registries && <section className="missing-entities" aria-label="Missing entities"><div><p className="eyebrow">Needs attention</p><h2>Missing entities</h2></div><p>These configured entities are no longer present in Home Assistant. Their HomeOS settings have been preserved. Choose a replacement only when it is the same logical device.</p><ul>{missingIds.map((entityId) => { const domain = entityId.split(".")[0]; const candidates = registries.entities.filter((entity) => entity.entity_id.split(".")[0] === domain); return <li key={entityId}><code>{entityId}</code><select aria-label={`Replacement for ${entityId}`} value={replacementChoices[entityId] ?? ""} onChange={(event) => setReplacementChoices((current) => ({ ...current, [entityId]: event.target.value }))} disabled={!isAdmin}><option value="">Choose replacement…</option>{candidates.map((entity) => <option value={entity.entity_id} key={entity.entity_id}>{displayName(entity, profile)} · {entity.entity_id}</option>)}</select><button type="button" onClick={() => replaceMissingEntity(entityId)} disabled={!isAdmin || !replacementChoices[entityId]}>Replace</button></li>; })}</ul></section>}
      {entities.length === 0 ? <section className="entity-list" aria-label="Entities"><p className="empty-state">No entities match these filters.</p></section> : <VirtualList key={virtualListResetKey} className="entity-list" items={entities} itemHeight={112} mobileItemHeight={208} height={720} ariaLabel="Entities" getKey={(entity) => entity.entity_id} renderItem={(entity, index) => {
          const override = profile ? entityOverride(entity, profile) : undefined; const included = profile ? isEntityIncluded(entity, profile, newEntityIds) : true;
          return <article className={`entity-row ${included ? "" : "excluded"}`} key={entity.entity_id}><div className="entity-identity"><strong>{displayName(entity, profile)}</strong><code>{entity.entity_id}</code>{adapter.getEntity(entity.entity_id)?.state === "unavailable" && <span className="unavailable-state">Unavailable</span>}</div><label className="rename">HomeOS name<input value={override?.displayName ?? ""} onChange={(event) => updateEntity(entity.entity_id, { displayName: event.target.value })} placeholder="Use HA name" disabled={!isAdmin} /></label><button type="button" className="include-button" aria-pressed={included} onClick={() => updateEntity(entity.entity_id, { included: !included })} disabled={!isAdmin}>{included ? "Included" : "Excluded"}</button><button type="button" className="reset-button" onClick={() => resetOverride(entity)} disabled={!isAdmin || !override}>Reset override</button><div className="reorder"><button type="button" aria-label={`Move ${displayName(entity, profile)} up`} onClick={() => move(entity.entity_id, -1)} disabled={!isAdmin || index === 0}>↑</button><button type="button" aria-label={`Move ${displayName(entity, profile)} down`} onClick={() => move(entity.entity_id, 1)} disabled={!isAdmin || index === entities.length - 1}>↓</button></div></article>;
        }} />}
      <div className="save-bar"><span>{entities.length} shown · rendered on demand</span><button type="button" onClick={save} disabled={!isAdmin || !envelope}>Save changes</button></div>
    </main>
  );
}

function displayName(entity: EntityRegistryEntry, profile: HomeOSProfile | undefined): string {
  return (profile ? entityOverride(entity, profile)?.displayName : undefined) || entity.name || entity.original_name || entity.entity_id;
}

function entityOverride(entity: EntityRegistryEntry, profile: HomeOSProfile) {
  return profile.entityOverrides[configurationKeyForEntity(entity, profile.entityReferences)];
}

function isEntityIncluded(entity: EntityRegistryEntry, profile: HomeOSProfile, newEntityIds: string[]): boolean {
  const override = entityOverride(entity, profile);
  if (override) return override.included;
  return !(profile.newDevicePolicy === "ask" && newEntityIds.includes(entity.entity_id));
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
