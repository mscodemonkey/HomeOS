import { useEffect, useState } from "react";
import type { HomeAssistantAdapter, InstallationInfo } from "../core/services/adapter";
import { appRegistry } from "../apps/registry";
import { GlassSurface } from "../components/GlassSurface";
import { EntityManager } from "../core/discovery/EntityManager";
import { PhaseZeroPanel } from "./PhaseZeroPanel";
import { applyAppearance, defaultAppearance, type AppearancePreferences, type GlassQuality, type ThemeMode } from "../themes/theme";
import shellStyles from "./shell.css?inline";

type Route = "home" | "manage" | "settings" | "diagnostics";

export function HomeOSShell({ adapter }: { adapter: HomeAssistantAdapter }) {
  const [, refresh] = useState(0);
  const [route, setRoute] = useState<Route>("home");
  const [info, setInfo] = useState<InstallationInfo>();
  const [appearance, setAppearance] = useState<AppearancePreferences>(defaultAppearance);

  useEffect(() => adapter.subscribe(() => refresh((value) => value + 1)), [adapter]);
  useEffect(() => { void adapter.getInfo().then(setInfo); }, [adapter]);
  useEffect(() => applyAppearance(appearance), [appearance]);

  const states = adapter.getStates();
  const domains = new Set(states.map((entity) => entity.entity_id.split(".")[0]));
  const availableApps = appRegistry.filter((app) => app.id === "settings" || app.domains.some((domain) => domains.has(domain)));

  if (route === "diagnostics") return <div className="homeos-route-root" data-homeos-theme={appearance.theme} data-homeos-glass={appearance.glass}><style>{shellStyles}</style><PhaseZeroPanel adapter={adapter} onBack={() => setRoute("settings")} /></div>;
  if (route === "manage") return <div className="homeos-route-root" data-homeos-theme={appearance.theme} data-homeos-glass={appearance.glass}><style>{shellStyles}</style><EntityManager adapter={adapter} onBack={() => setRoute("home")} /></div>;

  return (
    <div className="homeos-shell" data-homeos-theme={appearance.theme} data-homeos-glass={appearance.glass}>
      <style>{shellStyles}</style>
      <a className="skip-link" href="#homeos-content">Skip to content</a>
      <aside className="sidebar" aria-label="HomeOS navigation">
        <div className="brand-mark" aria-label="HomeOS">H</div>
        <nav>
          <button className={route === "home" ? "active" : ""} onClick={() => setRoute("home")} aria-current={route === "home" ? "page" : undefined}><span aria-hidden="true">⌂</span><span>Home</span></button>
          <button onClick={() => setRoute("manage")}><span aria-hidden="true">☷</span><span>Manage</span></button>
          <button className={route === "settings" ? "active" : ""} onClick={() => setRoute("settings")} aria-current={route === "settings" ? "page" : undefined}><span aria-hidden="true">⚙</span><span>Settings</span></button>
        </nav>
        <div className={`connection-dot ${info?.authenticated ? "online" : "mock"}`}><span aria-hidden="true" />{info?.authenticated ? "Connected" : "Mock mode"}</div>
      </aside>

      <main id="homeos-content" className="shell-content">
        {route === "home" ? (
          <>
            <header className="hero">
              <p className="eyebrow">HomeOS</p>
              <h1>Good evening</h1>
              <p>{adapter.mode === "mock" ? "Explore the responsive shell with safe fixture data." : "Your home, in one calm place."}</p>
            </header>
            <GlassSurface className="summary" aria-labelledby="summary-title">
              <div><p className="eyebrow">At a glance</p><h2 id="summary-title">{states.length} live entities</h2></div>
              <span className="status-chip">{info?.authenticated ? "Home Assistant" : "Standalone mock"}</span>
            </GlassSurface>
            <button type="button" className="manage-callout" onClick={() => setRoute("manage")}><span><strong>Manage entities</strong><small>Include, exclude, rename, order and group</small></span><span aria-hidden="true">›</span></button>
            <section className="apps-section" aria-labelledby="apps-title">
              <div className="section-heading"><div><p className="eyebrow">Apps</p><h2 id="apps-title">Your home</h2></div><span>{availableApps.length} available</span></div>
              <div className="app-grid">
                {availableApps.map((app) => (
                  <button key={app.id} className="app-tile" onClick={() => app.id === "settings" && setRoute("settings")} aria-label={`${app.name}: ${app.description}`}>
                    <span className={`app-icon app-${app.id}`} aria-hidden="true">{app.icon}</span>
                    <span className="app-name">{app.name}</span>
                    <span className="app-description">{app.description}</span>
                    {app.phase > 1 && <span className="phase-label">Foundation</span>}
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : (
          <SettingsShell appearance={appearance} onChange={setAppearance} onDiagnostics={() => setRoute("diagnostics")} version={info?.version} />
        )}
      </main>

      <nav className="bottom-nav" aria-label="HomeOS navigation">
        <button className={route === "home" ? "active" : ""} onClick={() => setRoute("home")} aria-current={route === "home" ? "page" : undefined}><span aria-hidden="true">⌂</span>Home</button>
        <button onClick={() => setRoute("manage")}><span aria-hidden="true">☷</span>Manage</button>
        <button className={route === "settings" ? "active" : ""} onClick={() => setRoute("settings")} aria-current={route === "settings" ? "page" : undefined}><span aria-hidden="true">⚙</span>Settings</button>
      </nav>
    </div>
  );
}

function SettingsShell({ appearance, onChange, onDiagnostics, version }: { appearance: AppearancePreferences; onChange: (next: AppearancePreferences) => void; onDiagnostics: () => void; version: string | undefined }) {
  return (
    <div className="settings-shell">
      <header className="hero"><p className="eyebrow">HomeOS</p><h1>Settings</h1><p>Shape the interface without changing Home Assistant.</p></header>
      <GlassSurface aria-labelledby="appearance-title">
        <p className="eyebrow">Display</p><h2 id="appearance-title">Appearance</h2>
        <fieldset><legend>Theme</legend><div className="segmented">{(["system", "light", "dark"] as ThemeMode[]).map((theme) => <button key={theme} type="button" aria-pressed={appearance.theme === theme} onClick={() => onChange({ ...appearance, theme })}>{theme}</button>)}</div></fieldset>
        <fieldset><legend>Glass quality</legend><div className="segmented">{(["full", "reduced", "opaque"] as GlassQuality[]).map((glass) => <button key={glass} type="button" aria-pressed={appearance.glass === glass} onClick={() => onChange({ ...appearance, glass })}>{glass}</button>)}</div></fieldset>
      </GlassSurface>
      <GlassSurface aria-labelledby="system-title"><p className="eyebrow">System</p><h2 id="system-title">Diagnostics</h2><p>Connection, registries and the Phase 0 validation tools.</p><button className="row-action" type="button" onClick={onDiagnostics}>Open diagnostics <span aria-hidden="true">›</span></button><p className="version">HomeOS {version ?? "loading"}</p></GlassSurface>
    </div>
  );
}
