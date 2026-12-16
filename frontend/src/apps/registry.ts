import { defineHomeOSApp, type AppDefinition } from "./framework/types";
export type { AppDefinition, HomeOSAppProps } from "./framework/types";

const discoveredModules = import.meta.glob<{ default: AppDefinition }>("./*/app.ts", { eager: true });
const discoveredApps = Object.values(discoveredModules).map((module) => module.default);
const themes = {
  warm: { foreground: "#ffffff", gradientStart: "#ffbc76", gradientEnd: "#e45f56" },
  purple: { foreground: "#ffffff", gradientStart: "#bf9cff", gradientEnd: "#7655cc" },
  neutral: { foreground: "#ffffff", gradientStart: "#d5dce5", gradientEnd: "#768599" },
  green: { foreground: "#ffffff", gradientStart: "#8fe0bd", gradientEnd: "#238a75" },
  pink: { foreground: "#ffffff", gradientStart: "#ff9bc1", gradientEnd: "#b83f77" },
  blue: { foreground: "#ffffff", gradientStart: "#86d5ff", gradientEnd: "#267fc4" },
} as const;

export const appRegistry: AppDefinition[] = [
  ...discoveredApps,
  defineHomeOSApp({ id: "climate", name: "Climate", description: "Temperature and comfort", icon: "∿", iconTheme: themes.warm, domains: ["climate", "fan"], phase: 4, kind: "placeholder" }),
  defineHomeOSApp({ id: "switches", name: "Switches", description: "Switches and helpers", icon: "⏻", iconTheme: themes.neutral, domains: ["switch", "input_boolean"], phase: 4, kind: "placeholder" }),
  defineHomeOSApp({ id: "sensors", name: "Sensors", description: "Live household readings", icon: "◌", iconTheme: themes.purple, domains: ["sensor", "binary_sensor"], phase: 4, kind: "placeholder" }),
  defineHomeOSApp({ id: "scenes", name: "Scenes", description: "Set the mood", icon: "✦", iconTheme: themes.purple, domains: ["scene"], phase: 4, kind: "placeholder" }),
  ...[{ id: "security", name: "Security", description: "Alarms and openings", icon: "◈", iconTheme: themes.green, domains: ["alarm_control_panel"], phase: 6 }, { id: "cameras", name: "Cameras", description: "Live views and events", icon: "▣", iconTheme: themes.pink, domains: ["camera"], phase: 6 }, { id: "access", name: "Access", description: "Locks, gates and garages", icon: "◇", iconTheme: themes.green, domains: ["lock"], phase: 6 }, { id: "blinds", name: "Blinds", description: "Covers and shades", icon: "☰", iconTheme: themes.blue, domains: ["cover"], phase: 6 }, { id: "energy", name: "Energy", description: "Power and energy flows", icon: "≋", iconTheme: themes.warm, domains: [], phase: 6 }, { id: "media", name: "Media", description: "Players and speakers", icon: "▶", iconTheme: themes.pink, domains: ["media_player"], phase: 6 }, { id: "automations", name: "Automations", description: "Routines and scripts", icon: "⌘", iconTheme: themes.blue, domains: ["automation", "script"], phase: 6 }].map((app) => defineHomeOSApp({ ...app, kind: "placeholder" })),
  defineHomeOSApp({ id: "devices", name: "Devices", description: "Show, hide and organise devices", icon: "▦", iconTheme: themes.neutral, domains: [], phase: 2, kind: "system" }),
  defineHomeOSApp({ id: "settings", name: "Settings", description: "Appearance and HomeOS", icon: "⚙", iconTheme: themes.neutral, domains: [], phase: 1, kind: "system" }),
].filter((app, index, all) => all.findIndex((candidate) => candidate.id === app.id) === index);

export function getAppDefinition(appId: string): AppDefinition | undefined { return appRegistry.find((app) => app.id === appId); }
