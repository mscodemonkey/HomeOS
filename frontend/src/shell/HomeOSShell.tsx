import { useEffect, useMemo, useState } from "react";
import type { HomeAssistantAdapter, InstallationInfo } from "../core/services/adapter";
import { appRegistry, getAppDefinition } from "../apps/registry";
import { AppHost } from "../apps/framework/AppHost";
import { GlassSurface } from "../components/GlassSurface";
import { EntityManager } from "../core/discovery/EntityManager";
import { PhaseZeroPanel } from "./PhaseZeroPanel";
import { applyAppearance, defaultAppearance, type AppearancePreferences, type GlassQuality, type ThemeMode } from "../themes/theme";
import shellStyles from "./shell.css?inline";
import { HomeScreen } from "../home-screen/HomeScreen";
import { ControlCentre } from "../control-centre/ControlCentre";

type Route = "home" | "manage" | "settings" | "diagnostics" | "app";

export function HomeOSShell({ adapter }: { adapter: HomeAssistantAdapter }) {
  const [, refresh] = useState(0);
  const [route, setRoute] = useState<Route>("home");
  const [activeAppId, setActiveAppId] = useState<string>();
  const [info, setInfo] = useState<InstallationInfo>();
  const [appearance, setAppearance] = useState<AppearancePreferences>(defaultAppearance);

  useEffect(() => adapter.subscribe(() => refresh((value) => value + 1)), [adapter]);
  useEffect(() => { void adapter.getInfo().then(setInfo); }, [adapter]);
  useEffect(() => applyAppearance(appearance), [appearance]);

  const states = adapter.getStates();
  const domains = new Set(states.map((entity) => entity.entity_id.split(".")[0]));
  const domainKey = [...domains].sort().join("|");
  const availableApps = useMemo(() => {
    const currentDomains = new Set(domainKey.split("|").filter(Boolean));
    return appRegistry.filter((app) => ["settings", "devices"].includes(app.id) || app.domains.some((domain) => currentDomains.has(domain)));
  }, [domainKey]);

  const openApp = (appId: string) => {
    if (appId === "settings") setRoute("settings");
    if (appId === "devices") setRoute("manage");
    if (getAppDefinition(appId)?.load) { setActiveAppId(appId); setRoute("app"); }
  };
  if (route === "diagnostics") return <div className="homeos-route-root app-route" data-homeos-theme={appearance.theme} data-homeos-glass={appearance.glass}><style>{shellStyles}</style><PhaseZeroPanel adapter={adapter} onBack={() => setRoute("settings")} /><ControlCentre adapter={adapter} onOpenApp={openApp} /></div>;
  if (route === "manage") return <div className="homeos-route-root app-route" data-homeos-theme={appearance.theme} data-homeos-glass={appearance.glass}><style>{shellStyles}</style><EntityManager adapter={adapter} onBack={() => setRoute("home")} /><ControlCentre adapter={adapter} onOpenApp={openApp} /></div>;
  if (route === "app" && activeAppId) return <div className="homeos-route-root app-route" data-homeos-theme={appearance.theme} data-homeos-glass={appearance.glass}><style>{shellStyles}</style><div className="shell-content"><AppHost appId={activeAppId} adapter={adapter} onBack={() => setRoute("home")} onManage={() => setRoute("manage")} /></div><ControlCentre adapter={adapter} onOpenApp={openApp} /></div>;

  return (
    <div className={`homeos-shell ${route === "home" ? "" : "app-route"}`} data-homeos-theme={appearance.theme} data-homeos-glass={appearance.glass}>
      <style>{shellStyles}</style>
      <a className="skip-link" href="#homeos-content">Skip to content</a>
      <main id="homeos-content" className="shell-content">
        {route === "home" ? (
          <HomeScreen adapter={adapter} apps={availableApps} onOpenApp={openApp} />
        ) : (
          <SettingsShell appearance={appearance} onChange={setAppearance} onBack={() => setRoute("home")} onDiagnostics={() => setRoute("diagnostics")} version={info?.version} />
        )}
      </main>
      <ControlCentre adapter={adapter} onOpenApp={openApp} />
    </div>
  );
}

function SettingsShell({ appearance, onChange, onBack, onDiagnostics, version }: { appearance: AppearancePreferences; onChange: (next: AppearancePreferences) => void; onBack: () => void; onDiagnostics: () => void; version: string | undefined }) {
  return (
    <div className="settings-shell">
      <button type="button" className="back-button" onClick={onBack}>← Home</button>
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
