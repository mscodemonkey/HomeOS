import type { ComponentType } from "react";
import type { HomeAssistantAdapter } from "../../core/services/adapter";

export interface HomeOSAppProps {
  adapter: HomeAssistantAdapter;
  onBack: () => void;
  onManage: () => void;
}

export interface HomeOSAppModule { default: ComponentType<HomeOSAppProps>; }
export interface AppIconTheme { foreground: string; gradientStart: string; gradientEnd: string; shadow?: string; glyphShadow?: string; }

export interface AppDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  iconTheme?: AppIconTheme;
  domains: string[];
  phase: number;
  kind: "app" | "system" | "placeholder";
  load?: () => Promise<HomeOSAppModule>;
}

export function defineHomeOSApp(definition: AppDefinition): Readonly<AppDefinition> {
  if (!/^[a-z][a-z0-9-]*$/.test(definition.id)) throw new Error(`Invalid HomeOS app id: ${definition.id}`);
  if (!definition.name.trim() || !definition.description.trim()) throw new Error(`HomeOS app ${definition.id} requires a name and description`);
  if (definition.kind === "app" && !definition.load) throw new Error(`HomeOS app ${definition.id} requires a module loader`);
  if (definition.kind === "app" && !definition.iconTheme) throw new Error(`HomeOS app ${definition.id} requires an icon colour scheme`);
  return Object.freeze({ ...definition, domains: Object.freeze([...new Set(definition.domains)]) as unknown as string[] });
}
