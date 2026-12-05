import { useEffect, useState } from "react";
import type { RegistrySnapshot } from "../types/home-assistant";
import type {
  ConfigurationEnvelope,
  HomeAssistantAdapter,
  InstallationInfo,
} from "../core/services/adapter";
import phaseZeroStyles from "./phase-zero.css?inline";

export function PhaseZeroPanel({ adapter, onBack }: { adapter: HomeAssistantAdapter; onBack?: () => void }) {
  const [, refresh] = useState(0);
  const [info, setInfo] = useState<InstallationInfo>();
  const [registries, setRegistries] = useState<RegistrySnapshot>();
  const [config, setConfig] = useState<ConfigurationEnvelope>();
  const [note, setNote] = useState("");
  const [lightId, setLightId] = useState("");
  const [message, setMessage] = useState("Loading Phase 0 diagnostics…");

  useEffect(() => adapter.subscribe(() => refresh((value) => value + 1)), [adapter]);
  useEffect(() => {
    let active = true;
    Promise.all([adapter.getInfo(), adapter.getRegistries(), adapter.getConfiguration()])
      .then(([nextInfo, nextRegistries, nextConfig]) => {
        if (!active) return;
        setInfo(nextInfo);
        setRegistries(nextRegistries);
        setConfig(nextConfig);
        setNote(nextConfig.configuration.diagnosticNote);
        setMessage("Diagnostics loaded.");
      })
      .catch((error: unknown) => active && setMessage(`Load failed: ${String(error)}`));
    return () => { active = false; };
  }, [adapter]);

  const save = async () => {
    if (!config) return;
    try {
      const next = await adapter.saveDiagnosticNote(config.revision, note);
      setConfig(next);
      setMessage(`Configuration saved at revision ${next.revision}.`);
    } catch (error) {
      setMessage(`Save failed: ${String(error)}`);
    }
  };

  const control = async (service: "turn_on" | "turn_off") => {
    if (!/^light\.[a-z0-9_]+$/.test(lightId)) {
      setMessage("Enter a valid light.* entity ID.");
      return;
    }
    const action = service === "turn_on" ? "turn on" : "turn off";
    if (!window.confirm(`Explicit test permission required: ${action} ${lightId}?`)) return;
    const result = await adapter.callService({
      domain: "light", service, target: { entity_id: lightId },
    });
    setMessage(
      result.success
        ? `${service} accepted; verify confirmed state for ${lightId}.`
        : `${service} failed: ${result.error}`,
    );
  };

  const states = adapter.getStates();
  const selected = adapter.getEntity(lightId);

  return (
    <main>
      <style>{phaseZeroStyles}</style>
      <header>
        {onBack && <button type="button" className="back-button" onClick={onBack}>‹ Settings</button>}
        <p className="eyebrow">HomeOS · Phase 0</p>
        <h1>Technical validation</h1>
        <p>This diagnostic surface preserves the validated Phase 0 tools.</p>
      </header>

      <div className={`mode ${adapter.mode}`}>Mode: {adapter.mode === "mock" ? "STANDALONE MOCK — no real devices" : "HOME ASSISTANT"}</div>
      <p role="status" aria-live="polite" className="status">{message}</p>

      <section aria-labelledby="connection-heading">
        <h2 id="connection-heading">Connection</h2>
        <dl>
          <div><dt>Adapter</dt><dd>{adapter.mode}</dd></div>
          <div><dt>Authenticated by HA</dt><dd>{info?.authenticated ? "Yes" : "No / mock"}</dd></div>
          <div><dt>HomeOS version</dt><dd>{info?.version ?? "Loading"}</dd></div>
          <div><dt>States</dt><dd>{states.length}</dd></div>
        </dl>
      </section>

      <section aria-labelledby="registry-heading">
        <h2 id="registry-heading">Registry metadata</h2>
        <dl>
          {(["entities", "devices", "areas", "floors", "labels"] as const).map((key) => (
            <div key={key}><dt>{key}</dt><dd>{registries?.errors[key] ? `Unavailable: ${registries.errors[key]}` : (registries?.[key].length ?? "Loading")}</dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="storage-heading">
        <h2 id="storage-heading">Persistence probe</h2>
        <label htmlFor="note">Diagnostic note (safe, non-sensitive)</label>
        <textarea id="note" maxLength={500} value={note} onChange={(event) => setNote(event.target.value)} disabled={info?.isAdmin === false} />
        {info?.isAdmin === false && <p>Read-only: HomeOS configuration changes require a Home Assistant administrator.</p>}
        <button type="button" onClick={save} disabled={!config || info?.isAdmin === false}>Save revision {config ? config.revision + 1 : "…"}</button>
      </section>

      <section aria-labelledby="control-heading">
        <h2 id="control-heading">Explicit test-light control</h2>
        <p>No entity is preselected. Use only an authorised, non-critical test light.</p>
        <label htmlFor="light-id">Test light entity ID</label>
        <input id="light-id" value={lightId} onChange={(event) => setLightId(event.target.value.trim())} placeholder="light.authorised_test" autoComplete="off" />
        <p>Confirmed state: <strong>{selected?.state ?? "not found"}</strong></p>
        <div className="actions">
          <button type="button" onClick={() => control("turn_on")} disabled={!lightId}>Turn on…</button>
          <button type="button" onClick={() => control("turn_off")} disabled={!lightId}>Turn off…</button>
        </div>
      </section>
    </main>
  );
}
