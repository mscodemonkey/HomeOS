import { useEffect, type ReactNode } from "react";

export function BottomSheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => { const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; document.addEventListener("keydown", closeOnEscape); return () => document.removeEventListener("keydown", closeOnEscape); }, [onClose]);
  return <div className="bottom-sheet-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="bottom-sheet" role="dialog" aria-modal="true" aria-labelledby="light-detail-title"><header><h2 id="light-detail-title">{title}</h2><button type="button" onClick={onClose} aria-label={`Close ${title} details`}>×</button></header>{children}</section></div>;
}
