import type { DeviceRegistryEntry, EntityRegistryEntry } from "../../types/home-assistant";

export function deviceIdentity(entity: EntityRegistryEntry, devices: DeviceRegistryEntry[]): string | undefined {
  const device = entity.device_id ? devices.find((candidate) => candidate.id === entity.device_id) : undefined;
  const manufacturer = clean(device?.manufacturer);
  const model = clean(device?.model) ?? clean(device?.model_id);
  if (manufacturer && model) return model.toLocaleLowerCase().includes(manufacturer.toLocaleLowerCase()) ? model : `${manufacturer} · ${model}`;
  if (manufacturer || model) return manufacturer ?? model;
  return clean(entity.platform) ? humanise(entity.platform!) : undefined;
}

function clean(value: string | null | undefined): string | undefined { const result = value?.trim(); return result || undefined; }
function humanise(value: string): string { return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toLocaleUpperCase()); }
