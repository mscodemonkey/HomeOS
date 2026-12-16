import { Component, createElement, lazy, Suspense, type ErrorInfo, type ReactNode } from "react";
import type { HomeAssistantAdapter } from "../../core/services/adapter";
import { appRegistry, getAppDefinition } from "../registry";

const componentCache = new Map(appRegistry.filter((definition) => definition.load).map((definition) => [definition.id, lazy(definition.load!)]));

export function AppHost({ appId, adapter, onBack, onManage }: { appId: string; adapter: HomeAssistantAdapter; onBack: () => void; onManage: () => void }) {
  const definition = getAppDefinition(appId);
  if (!definition?.load) return <AppHostFailure onBack={onBack}>This app is not installed or cannot be opened.</AppHostFailure>;
  const App = componentCache.get(appId)!;
  return <AppErrorBoundary key={appId} onBack={onBack}><Suspense fallback={<main className="core-app"><p className="app-loading" role="status">Opening {definition.name}…</p></main>}>{createElement(App, { adapter, onBack, onManage })}</Suspense></AppErrorBoundary>;
}

class AppErrorBoundary extends Component<{ children: ReactNode; onBack: () => void }, { error?: string }> {
  state: { error?: string } = {};
  static getDerivedStateFromError(error: unknown) { return { error: error instanceof Error ? error.message : String(error) }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error("HomeOS app failed", error, info.componentStack); }
  render() { return this.state.error ? <AppHostFailure onBack={this.props.onBack}>{this.state.error}</AppHostFailure> : this.props.children; }
}

function AppHostFailure({ onBack, children }: { onBack: () => void; children: ReactNode }) {
  return <main className="core-app"><section className="app-state error-state" role="alert"><h1>Could not open app</h1><p>{children}</p><button type="button" onClick={onBack}>Return Home</button></section></main>;
}
