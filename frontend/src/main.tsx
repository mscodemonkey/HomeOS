import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { InjectedHomeAssistantAdapter } from "./core/connection/home-assistant-adapter";
import { MockHomeAssistantAdapter } from "./mock/mock-adapter";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { HomeOSShell } from "./shell/HomeOSShell";
import type { HassLike } from "./types/home-assistant";

class HomeOSPanelElement extends HTMLElement {
  private root: Root | undefined;
  private adapter: InjectedHomeAssistantAdapter | undefined;

  set hass(value: HassLike) {
    if (this.adapter) this.adapter.updateHass(value);
    else {
      this.adapter = new InjectedHomeAssistantAdapter(value);
      this.mount(this.adapter);
    }
  }

  connectedCallback() {
    if (__HOMEOS_MOCK_MODE__ && !this.root) this.mount(new MockHomeAssistantAdapter());
  }

  disconnectedCallback() {
    this.root?.unmount();
    this.root = undefined;
  }

  private mount(adapter: InjectedHomeAssistantAdapter | MockHomeAssistantAdapter) {
    this.root = createRoot(this);
    this.root.render(<StrictMode><ErrorBoundary><HomeOSShell adapter={adapter} /></ErrorBoundary></StrictMode>);
  }
}

if (!customElements.get("homeos-panel")) customElements.define("homeos-panel", HomeOSPanelElement);

if (__HOMEOS_MOCK_MODE__) {
  const target = document.getElementById("root");
  if (target) createRoot(target).render(<StrictMode><ErrorBoundary><HomeOSShell adapter={new MockHomeAssistantAdapter()} /></ErrorBoundary></StrictMode>);
}
