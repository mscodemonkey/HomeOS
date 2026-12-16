export interface AppDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  domains: string[];
  phase: number;
}

export const appRegistry: AppDefinition[] = [
  { id: "lights", name: "Lights", description: "Lighting and ambience", icon: "mdi:lightbulb", domains: ["light"], phase: 4 },
  { id: "climate", name: "Climate", description: "Temperature and comfort", icon: "∿", domains: ["climate", "fan"], phase: 4 },
  { id: "switches", name: "Switches", description: "Switches and helpers", icon: "⏻", domains: ["switch", "input_boolean"], phase: 4 },
  { id: "sensors", name: "Sensors", description: "Live household readings", icon: "◌", domains: ["sensor", "binary_sensor"], phase: 4 },
  { id: "scenes", name: "Scenes", description: "Set the mood", icon: "✦", domains: ["scene"], phase: 4 },
  { id: "security", name: "Security", description: "Alarms and openings", icon: "◈", domains: ["alarm_control_panel"], phase: 6 },
  { id: "cameras", name: "Cameras", description: "Live views and events", icon: "▣", domains: ["camera"], phase: 6 },
  { id: "access", name: "Access", description: "Locks, gates and garages", icon: "◇", domains: ["lock"], phase: 6 },
  { id: "blinds", name: "Blinds", description: "Covers and shades", icon: "☰", domains: ["cover"], phase: 6 },
  { id: "energy", name: "Energy", description: "Power and energy flows", icon: "≋", domains: [], phase: 6 },
  { id: "media", name: "Media", description: "Players and speakers", icon: "▶", domains: ["media_player"], phase: 6 },
  { id: "automations", name: "Automations", description: "Routines and scripts", icon: "⌘", domains: ["automation", "script"], phase: 6 },
  { id: "devices", name: "Devices", description: "Show, hide and organise devices", icon: "▦", domains: [], phase: 2 },
  { id: "settings", name: "Settings", description: "Appearance and HomeOS", icon: "⚙", domains: [], phase: 1 },
];
