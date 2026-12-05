import { useEffect, useMemo, useState } from "react";
import type { ConfigurationEnvelope, HomeAssistantAdapter, HomeOSGroup, HomeOSProfile } from "../services/adapter";
import type { EntityRegistryEntry, RegistrySnapshot } from "../../types/home-assistant";

type Filter = "all" | "included" | "excluded";

export function EntityManager({ adapter, onBack }: { adapter: HomeAssistantAdapter; onBack: () => void }) {
  const [envelope, setEnvelope] = useState<ConfigurationEnvelope>();
  const [registries, setRegistries] = useState<RegistrySnapshot>();
  const [isAdmin, setIsAdmin] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [message, setMessage] = useState("Loading entities…");
  const [groupName, setGroupName] = useState("");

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
      return (filter === "all" || (filter === "included" ? included : !included)) && (!query || name.includes(query.toLowerCase()) || entity.entity_id.includes(query.toLowerCase()));
    });
  }, [filter, profile, query, registries]);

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
      </section>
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
