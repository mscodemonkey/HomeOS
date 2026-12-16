import { useEffect, useId, type ReactNode } from "react";
import styles from "./bottom-sheet.css?inline";

export function BottomSheet({ title, subtitle, onClose, children }: { title: string; subtitle?: string | undefined; onClose: () => void; children: ReactNode }) {
  const titleId = useId();
  useEffect(() => { const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; document.addEventListener("keydown", closeOnEscape); return () => document.removeEventListener("keydown", closeOnEscape); }, [onClose]);
  return <div className="bottom-sheet-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><style>{styles}</style><section className="bottom-sheet" role="dialog" aria-modal="true" aria-labelledby={titleId}><header><div>{subtitle && <p className="bottom-sheet-subtitle">{subtitle}</p>}<h2 id={titleId}>{title}</h2></div><button type="button" onClick={onClose} aria-label={`Close ${title} details`}>×</button></header>{children}</section></div>;
}
