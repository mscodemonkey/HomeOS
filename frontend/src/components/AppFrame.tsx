import type { ReactNode } from "react";
import styles from "./app-frame.css?inline";

export function AppFrame({ title, subtitle, onBack, actions, children }: { title: string; subtitle: string; onBack: () => void; actions?: ReactNode; children: ReactNode }) {
  return <main className="core-app"><style>{styles}</style><header className="core-app-header"><button type="button" className="back-button" onClick={onBack}>← Home</button><div><p className="eyebrow">HomeOS app</p><h1>{title}</h1><p>{subtitle}</p></div>{actions && <div className="core-app-actions">{actions}</div>}</header>{children}</main>;
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return <section className="app-state" role="status"><h2>{title}</h2><p>{children}</p></section>;
}

export function ErrorState({ children }: { children: ReactNode }) {
  return <section className="app-state error-state" role="alert"><h2>Could not load this app</h2><p>{children}</p></section>;
}
