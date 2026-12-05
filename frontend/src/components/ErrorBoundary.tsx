import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props { children: ReactNode; }
interface State { failed: boolean; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State { return { failed: true }; }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("HomeOS surface failed", error, info.componentStack);
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="fatal-error" role="alert">
          <p className="eyebrow">HomeOS</p>
          <h1>This surface could not open</h1>
          <p>Your Home Assistant devices and dashboards are unaffected. Reload to try again.</p>
          <button type="button" onClick={() => window.location.reload()}>Reload HomeOS</button>
        </main>
      );
    }
    return this.props.children;
  }
}
