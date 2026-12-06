type UUIDSource = { randomUUID?: () => string };

export function createLocalId(prefix: string, source: UUIDSource | null = globalThis.crypto, now: () => number = Date.now, random: () => number = Math.random): string {
  if (typeof source?.randomUUID === "function") return `${prefix}-${source.randomUUID()}`;
  const timePart = now().toString(36);
  const randomPart = Math.floor(random() * Number.MAX_SAFE_INTEGER).toString(36).padStart(11, "0");
  return `${prefix}-${timePart}-${randomPart}`;
}
