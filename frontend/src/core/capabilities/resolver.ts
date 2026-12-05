import type { HassEntity } from "../../types/home-assistant";

export const capabilityLabels = {
  on_off: "On/off",
  brightness: "Brightness",
  colour_temperature: "Colour temperature",
  colour: "Colour",
  effects: "Effects",
  target_temperature: "Target temperature",
  temperature_range: "Temperature range",
  fan_speed: "Fan speed",
  presets: "Presets",
  open_close: "Open/close",
  position: "Position",
  tilt: "Tilt",
  secure: "Lock/unlock",
  alarm_modes: "Alarm modes",
  playback: "Playback",
  volume: "Volume",
  source: "Source selection",
  battery: "Battery reading",
  power: "Power reading",
  energy: "Energy reading",
} as const;

export type EntityCapability = keyof typeof capabilityLabels;

const COLOUR_MODES = new Set(["hs", "rgb", "rgbw", "rgbww", "xy"]);

export function resolveCapabilities(entity: HassEntity | undefined): EntityCapability[] {
  if (!entity) return [];
  const [domain] = entity.entity_id.split(".");
  const attributes = entity.attributes;
  const capabilities = new Set<EntityCapability>();

  if (["light", "switch", "input_boolean", "fan", "climate", "media_player"].includes(domain ?? "")) capabilities.add("on_off");
  if (domain === "light") {
    const modes = stringArray(attributes.supported_color_modes);
    if (modes.some((mode) => mode !== "onoff" && mode !== "unknown")) capabilities.add("brightness");
    if (modes.includes("color_temp")) capabilities.add("colour_temperature");
    if (modes.some((mode) => COLOUR_MODES.has(mode))) capabilities.add("colour");
    if (stringArray(attributes.effect_list).length > 0) capabilities.add("effects");
  }
  if (domain === "climate") {
    if (hasNumber(attributes, "temperature") || hasNumber(attributes, "min_temp")) capabilities.add("target_temperature");
    if (hasNumber(attributes, "target_temp_low") || hasNumber(attributes, "target_temp_high")) capabilities.add("temperature_range");
    if (stringArray(attributes.fan_modes).length > 0) capabilities.add("fan_speed");
    if (stringArray(attributes.preset_modes).length > 0) capabilities.add("presets");
  }
  if (domain === "fan") {
    if (hasNumber(attributes, "percentage") || hasNumber(attributes, "percentage_step")) capabilities.add("fan_speed");
    if (stringArray(attributes.preset_modes).length > 0) capabilities.add("presets");
  }
  if (domain === "cover") {
    capabilities.add("open_close");
    if (hasNumber(attributes, "current_position")) capabilities.add("position");
    if (hasNumber(attributes, "current_tilt_position")) capabilities.add("tilt");
  }
  if (domain === "lock") capabilities.add("secure");
  if (domain === "alarm_control_panel") capabilities.add("alarm_modes");
  if (domain === "media_player") {
    capabilities.add("playback");
    if (hasNumber(attributes, "volume_level")) capabilities.add("volume");
    if (stringArray(attributes.source_list).length > 0) capabilities.add("source");
  }

  const deviceClass = typeof attributes.device_class === "string" ? attributes.device_class : "";
  if (deviceClass === "battery") capabilities.add("battery");
  if (deviceClass === "power") capabilities.add("power");
  if (deviceClass === "energy") capabilities.add("energy");
  return [...capabilities].sort();
}

function stringArray(value: unknown): string[] {
  if (typeof value === "string") return [value];
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function hasNumber(attributes: Record<string, unknown>, key: string): boolean {
  return typeof attributes[key] === "number";
}
