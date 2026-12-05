import type { HTMLAttributes, ReactNode } from "react";

export function GlassSurface({ children, className = "", ...props }: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  return <section className={`glass-surface ${className}`.trim()} {...props}>{children}</section>;
}
