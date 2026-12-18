import type { LayoutPosition } from "../core/services/adapter";

export interface PositionedItem {
  id: string;
  position: LayoutPosition;
}

export type MoveDirection = "up" | "down" | "left" | "right";

export function columnsForWidth(width: number, iconSize: "small" | "medium" | "large" = "medium"): number {
  if (width < 600) {
    const sizes = width < 360 ? { small: 54, medium: 64, large: 70 } : width < 400 ? { small: 58, medium: 70, large: 78 } : { small: 64, medium: 78, large: 90 };
    const available = Math.max(0, width - 40);
    return Math.max(2, Math.min(6, Math.floor((available + 16) / (sizes[iconSize] + 16))));
  }
  if (width < 1024) return 6;
  if (width < 1440) return 8;
  return 12;
}

export function positionsOverlap(a: LayoutPosition, b: LayoutPosition): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function isPositionAvailable<T extends PositionedItem>(items: readonly T[], position: LayoutPosition, columns: number, ignoredId?: string): boolean {
  return isWithinBounds(position, columns) && !items.some((item) => item.id !== ignoredId && positionsOverlap(item.position, position));
}

export function placeAtNearestSlot<T extends PositionedItem>(items: readonly T[], item: T, preferred: LayoutPosition, columns: number, excludedPosition?: LayoutPosition): T {
  const normalized = normalizePosition(preferred, columns);
  if (!samePosition(normalized, excludedPosition) && isPositionAvailable(items, normalized, columns, item.id)) return withPosition(item, normalized);

  const maxRow = Math.max(normalized.y + items.length * 4 + 8, 16);
  for (let distance = 1; distance <= maxRow + columns; distance += 1) {
    const candidates: LayoutPosition[] = [];
    for (let y = 0; y <= maxRow; y += 1) {
      for (let x = 0; x <= columns - normalized.width; x += 1) {
        if (Math.abs(x - normalized.x) + Math.abs(y - normalized.y) === distance) candidates.push({ ...normalized, x, y });
      }
    }
    candidates.sort((a, b) => a.y - b.y || a.x - b.x);
    const available = candidates.find((position) => !samePosition(position, excludedPosition) && isPositionAvailable(items, position, columns, item.id));
    if (available) return withPosition(item, available);
  }

  return withPosition(item, { ...normalized, x: 0, y: maxRow + 1 });
}

export function projectLayout<T extends PositionedItem>(items: readonly T[], sourceColumns: number, targetColumns: number): T[] {
  const ordered = [...items].sort((a, b) => a.position.y - b.position.y || a.position.x - b.position.x || a.id.localeCompare(b.id));
  return ordered.reduce<T[]>((placed, item) => {
    const width = Math.min(item.position.width, targetColumns);
    const maxSourceX = Math.max(1, sourceColumns - item.position.width);
    const maxTargetX = Math.max(0, targetColumns - width);
    const scaledX = Math.round((item.position.x / maxSourceX) * maxTargetX);
    return [...placed, placeAtNearestSlot(placed, item, { ...item.position, x: scaledX, width }, targetColumns)];
  }, []);
}

export function scaleLayoutColumns<T extends PositionedItem>(items: readonly T[], sourceColumns: number, targetColumns: number): T[] {
  if (sourceColumns === targetColumns) return [...items];
  return items.map((item) => {
    const width = Math.min(item.position.width, targetColumns);
    const sourceRange = Math.max(1, sourceColumns - item.position.width);
    const targetRange = Math.max(0, targetColumns - width);
    return withPosition(item, { ...item.position, x: Math.round((item.position.x / sourceRange) * targetRange), width });
  });
}

export function findProjectedOccupant<T extends PositionedItem>(items: readonly T[], draggedId: string, target: LayoutPosition, sourceColumns: number, targetColumns: number): T | undefined {
  const projected = projectLayout(items, sourceColumns, targetColumns);
  const occupant = projected.find((item) => item.id !== draggedId && positionsOverlap(item.position, target));
  return occupant ? items.find((item) => item.id === occupant.id) : undefined;
}

export function insertItemInProjectedOrder<T extends PositionedItem>(items: readonly T[], itemId: string, targetX: number, targetY: number, sourceColumns: number, targetColumns: number): T[] {
  const projected = projectLayout(items, sourceColumns, targetColumns);
  const dragged = projected.find((item) => item.id === itemId);
  if (!dragged || dragged.position.width !== 1 || dragged.position.height !== 1) return [...items];
  const sourceIndex = dragged.position.y * targetColumns + dragged.position.x;
  const targetIndex = targetY * targetColumns + targetX;
  if (sourceIndex === targetIndex) return [...items];

  const occupants = new Map<number, T>();
  for (const item of projected) {
    if (item.id === itemId) continue;
    for (let y = item.position.y; y < item.position.y + item.position.height; y += 1) {
      for (let x = item.position.x; x < item.position.x + item.position.width; x += 1) occupants.set(y * targetColumns + x, item);
    }
  }

  const targetOccupant = occupants.get(targetIndex);
  if (!targetOccupant) {
    const canonicalX = targetColumns === 1 ? 0 : Math.round((targetX / (targetColumns - 1)) * (sourceColumns - 1));
    return items.map((item) => item.id === itemId ? withPosition(item, { ...item.position, x: canonicalX, y: targetY }) : item);
  }
  if (targetOccupant.position.width !== 1 || targetOccupant.position.height !== 1) return [...items];

  const maxIndex = (Math.max(targetY, ...projected.map((item) => item.position.y + item.position.height - 1)) + 2) * targetColumns - 1;
  const findVacancy = (direction: -1 | 1): number | undefined => {
    for (let index = targetIndex + direction; index >= 0 && index <= maxIndex; index += direction) {
      const occupant = occupants.get(index);
      if (!occupant) return index;
      if (occupant.position.width !== 1 || occupant.position.height !== 1) return undefined;
    }
    return undefined;
  };
  const leftVacancy = findVacancy(-1);
  const rightVacancy = findVacancy(1);
  const preferredDirection = sourceIndex < targetIndex ? -1 : 1;
  const candidates = [leftVacancy, rightVacancy].filter((index): index is number => index !== undefined);
  if (candidates.length === 0) return [...items];
  candidates.sort((a, b) => Math.abs(a - targetIndex) - Math.abs(b - targetIndex)
    || (Math.sign(a - targetIndex) === preferredDirection ? -1 : 1));
  const vacancy = candidates[0]!;

  const destinations = new Map<string, number>();
  if (vacancy > targetIndex) {
    for (let index = vacancy; index > targetIndex; index -= 1) {
      const occupant = occupants.get(index - 1);
      if (occupant) destinations.set(occupant.id, index);
    }
  } else {
    for (let index = vacancy; index < targetIndex; index += 1) {
      const occupant = occupants.get(index + 1);
      if (occupant) destinations.set(occupant.id, index);
    }
  }
  destinations.set(itemId, targetIndex);

  return items.map((item) => {
    const index = destinations.get(item.id);
    if (index === undefined) return item;
    const displayX = index % targetColumns;
    const displayY = Math.floor(index / targetColumns);
    const canonicalX = targetColumns === 1 ? 0 : Math.round((displayX / (targetColumns - 1)) * (sourceColumns - 1));
    return withPosition(item, { ...item.position, x: canonicalX, y: displayY });
  });
}

export function moveItem<T extends PositionedItem>(items: readonly T[], itemId: string, direction: MoveDirection, columns: number): T[] {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) return [...items];
  const delta = direction === "left" ? [-1, 0] : direction === "right" ? [1, 0] : direction === "up" ? [0, -1] : [0, 1];
  const preferred = { ...item.position, x: item.position.x + delta[0]!, y: item.position.y + delta[1]! };
  const moved = placeAtNearestSlot(items, item, preferred, columns, item.position);
  return items.map((candidate) => candidate.id === itemId ? moved : candidate);
}

export function moveItemToPosition<T extends PositionedItem>(items: readonly T[], itemId: string, x: number, y: number, columns: number): T[] {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) return [...items];
  const preferred = { ...item.position, x, y };
  const moved = placeAtNearestSlot(items, item, preferred, columns, item.position);
  return items.map((candidate) => candidate.id === itemId ? moved : candidate);
}

export function moveItemWithDisplacement<T extends PositionedItem>(items: readonly T[], itemId: string, x: number, y: number, columns: number): T[] {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) return [...items];
  const target = normalizePosition({ ...item.position, x, y }, columns);
  const collided = items.filter((candidate) => candidate.id !== itemId && positionsOverlap(candidate.position, target));
  if (collided.some((candidate) => candidate.position.width !== item.position.width || candidate.position.height !== item.position.height)) return [...items];

  const stationary = items.filter((candidate) => candidate.id !== itemId && !collided.some((moving) => moving.id === candidate.id));
  const placed: T[] = [...stationary, withPosition(item, target)];
  for (const displaced of collided) {
    placed.push(placeAtNearestSlot(placed, displaced, item.position, columns));
  }
  const byId = new Map(placed.map((candidate) => [candidate.id, candidate]));
  return items.map((candidate) => byId.get(candidate.id) ?? candidate);
}

export function canonicalDropPosition(clientX: number, clientY: number, bounds: { left: number; top: number; width: number }, targetColumns: number, canonicalColumns: number, rowStep: number): { x: number; y: number } {
  const projectedX = Math.max(0, Math.min(targetColumns - 1, Math.floor(((clientX - bounds.left) / Math.max(bounds.width, 1)) * targetColumns)));
  const x = targetColumns === 1 ? 0 : Math.round((projectedX / (targetColumns - 1)) * (canonicalColumns - 1));
  const safeRowStep = Number.isFinite(rowStep) && rowStep > 0 ? rowStep : 1;
  const y = Math.max(0, Math.floor((clientY - bounds.top) / safeRowStep));
  return { x, y };
}

export function resolveRowStep(configuredHeight: number, measuredHeight: number, gap: number): number {
  const height = Number.isFinite(configuredHeight) && configuredHeight > 0 ? configuredHeight : measuredHeight;
  const safeHeight = Number.isFinite(height) && height > 0 ? height : 1;
  return safeHeight + (Number.isFinite(gap) && gap > 0 ? gap : 0);
}

export function resizeItem<T extends PositionedItem>(items: readonly T[], itemId: string, width: number, height: number, columns: number): T[] {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) return [...items];
  const preferred = normalizePosition({ ...item.position, width, height }, columns);
  if (!isPositionAvailable(items, preferred, columns, itemId)) return [...items];
  return items.map((candidate) => candidate.id === itemId ? withPosition(item, preferred) : candidate);
}

export function hasLayoutCollisions(items: readonly PositionedItem[], columns: number): boolean {
  return items.some((item, index) => !isWithinBounds(item.position, columns) || items.slice(index + 1).some((other) => positionsOverlap(item.position, other.position)));
}

function normalizePosition(position: LayoutPosition, columns: number): LayoutPosition {
  const width = Math.max(1, Math.min(Math.trunc(position.width), columns));
  const height = Math.max(1, Math.min(Math.trunc(position.height), 12));
  return {
    x: Math.max(0, Math.min(Math.trunc(position.x), columns - width)),
    y: Math.max(0, Math.trunc(position.y)),
    width,
    height,
  };
}

function isWithinBounds(position: LayoutPosition, columns: number): boolean {
  return Number.isInteger(position.x) && Number.isInteger(position.y) && Number.isInteger(position.width) && Number.isInteger(position.height) && position.x >= 0 && position.y >= 0 && position.width >= 1 && position.height >= 1 && position.x + position.width <= columns;
}

function withPosition<T extends PositionedItem>(item: T, position: LayoutPosition): T {
  return { ...item, position };
}

function samePosition(a: LayoutPosition, b: LayoutPosition | undefined): boolean {
  return Boolean(b && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height);
}
