import { describe, expect, it } from "vitest";
import { canonicalDropPosition, columnsForWidth, findProjectedOccupant, hasLayoutCollisions, insertItemInProjectedOrder, moveItem, moveItemToPosition, moveItemWithDisplacement, placeAtNearestSlot, positionsOverlap, projectLayout, resizeItem, resolveRowStep, scaleLayoutColumns, type PositionedItem } from "../src/home-screen/layout-engine";

const item = (id: string, x: number, y: number, width = 1, height = 1): PositionedItem => ({ id, position: { x, y, width, height } });

describe("home-screen layout engine", () => {
  it("uses the specified responsive column policies", () => {
    expect(columnsForWidth(390)).toBe(4);
    expect(columnsForWidth(430, "large")).toBe(3);
    expect(columnsForWidth(430, "medium")).toBe(4);
    expect(columnsForWidth(500, "medium")).toBe(5);
    expect(columnsForWidth(599, "medium")).toBe(6);
    expect(columnsForWidth(600)).toBe(6);
    expect(columnsForWidth(1024)).toBe(8);
    expect(columnsForWidth(1440)).toBe(12);
  });

  it("moves an occupied one-cell destination into the dragged item's vacated slot", () => {
    const layout = [item("a", 0, 0), item("b", 1, 0), item("c", 2, 0)];
    const moved = moveItemWithDisplacement(layout, "a", 1, 0, 4);
    expect(moved.find((candidate) => candidate.id === "a")?.position).toMatchObject({ x: 1, y: 0 });
    expect(moved.find((candidate) => candidate.id === "b")?.position).toMatchObject({ x: 0, y: 0 });
    expect(hasLayoutCollisions(moved, 4)).toBe(false);
  });

  it("preserves an empty responsive cell between launchers when upgrading legacy coordinates", () => {
    const legacy = [item("cameras", 1, 1), item("access", 2, 1)];
    const canonical = scaleLayoutColumns(legacy, 4, 12);
    expect(projectLayout(canonical, 12, 5).map(({ id, position }) => [id, position.x])).toEqual([["cameras", 1], ["access", 3]]);

    const moved = moveItemWithDisplacement(canonical, "cameras", 6, 1, 12);
    expect(projectLayout(moved, 12, 5).map(({ id, position }) => [id, position.x])).toEqual([["cameras", 2], ["access", 3]]);
  });

  it("resolves an occupied visible cell to the occupant's exact canonical position", () => {
    const canonical = scaleLayoutColumns([item("cameras", 1, 1), item("access", 2, 1)], 4, 12);
    const occupant = findProjectedOccupant(canonical, "cameras", { x: 3, y: 1, width: 1, height: 1 }, 12, 5);
    expect(occupant?.id).toBe("access");
    expect(occupant?.position.x).toBe(7);

    const moved = insertItemInProjectedOrder(canonical, "cameras", 3, 1, 12, 5);
    expect(projectLayout(moved, 12, 5).map(({ id, position }) => [id, position.x])).toEqual([["access", 2], ["cameras", 3]]);
  });

  it("shifts only the destination-local chain into the nearest vacancy", () => {
    const layout = [item("cameras", 1, 1), item("media", 0, 2), item("automations", 1, 2), item("settings", 2, 2)];
    const moved = insertItemInProjectedOrder(layout, "cameras", 2, 2, 4, 4);
    expect(moved.map(({ id, position }) => [id, position.x, position.y])).toEqual([
      ["cameras", 2, 2], ["media", 0, 2], ["automations", 1, 2], ["settings", 3, 2],
    ]);
    expect(hasLayoutCollisions(moved, 4)).toBe(false);
  });

  it("shifts across a row edge only when it is the nearest destination vacancy", () => {
    const layout = [item("a", 8, 0), item("b", 11, 0), item("c", 0, 1)];
    const movedRight = insertItemInProjectedOrder(layout, "a", 0, 1, 12, 4);
    expect(projectLayout(movedRight, 12, 4).map(({ id, position }) => [id, position.x, position.y])).toEqual([
      ["b", 3, 0], ["a", 0, 1], ["c", 1, 1],
    ]);

    const movedLeft = insertItemInProjectedOrder(movedRight, "a", 2, 0, 12, 4);
    expect(projectLayout(movedLeft, 12, 4).map(({ id, position }) => [id, position.x, position.y])).toEqual([
      ["a", 2, 0], ["b", 3, 0], ["c", 1, 1],
    ]);
  });

  it("uses edge-touching rectangles without reporting a collision", () => {
    expect(positionsOverlap(item("a", 0, 0).position, item("b", 1, 0).position)).toBe(false);
    expect(positionsOverlap(item("a", 0, 0, 2, 2).position, item("b", 1, 1).position)).toBe(true);
  });

  it("finds a deterministic nearest free slot", () => {
    const existing = [item("a", 0, 0), item("b", 1, 0), item("c", 0, 1)];
    const placed = placeAtNearestSlot(existing, item("new", 0, 0), { x: 0, y: 0, width: 1, height: 1 }, 4);
    expect(placed.position).toEqual({ x: 2, y: 0, width: 1, height: 1 });
  });

  it("projects a desktop layout onto mobile without overlap", () => {
    const desktop = [item("a", 0, 0, 4, 2), item("b", 4, 0, 4, 2), item("c", 8, 0, 4, 2), item("d", 0, 2, 6, 1)];
    const mobile = projectLayout(desktop, 12, 4);
    expect(hasLayoutCollisions(mobile, 4)).toBe(false);
    expect(mobile.map((entry) => entry.id)).toEqual(["a", "b", "c", "d"]);
    expect(mobile.every((entry) => entry.position.x + entry.position.width <= 4)).toBe(true);
  });

  it("moves through the same collision-safe placement used by pointer editing", () => {
    const layout = [item("a", 0, 0), item("b", 1, 0), item("c", 2, 0)];
    const moved = moveItem(layout, "a", "right", 4);
    expect(moved.find((entry) => entry.id === "a")?.position).toEqual({ x: 1, y: 1, width: 1, height: 1 });
    expect(hasLayoutCollisions(moved, 4)).toBe(false);
  });

  it("places pointer drops through the collision-safe canonical grid", () => {
    const layout = [item("a", 0, 0), item("b", 1, 0), item("c", 2, 0)];
    const moved = moveItemToPosition(layout, "a", 1, 0, 4);
    expect(moved.find((entry) => entry.id === "a")?.position).toEqual({ x: 1, y: 1, width: 1, height: 1 });
    expect(hasLayoutCollisions(moved, 4)).toBe(false);
  });

  it("maps responsive pointer coordinates back to canonical positions", () => {
    expect(canonicalDropPosition(750, 250, { left: 100, top: 100, width: 800 }, 8, 4, 120)).toEqual({ x: 3, y: 1 });
    expect(canonicalDropPosition(-20, -10, { left: 0, top: 0, width: 400 }, 4, 4, 100)).toEqual({ x: 0, y: 0 });
    expect(canonicalDropPosition(200, 20, { left: 0, top: 0, width: 400 }, 4, 4, Number.NaN)).toEqual({ x: 2, y: 20 });
  });

  it("uses a measured row height when the configured CSS value is unavailable", () => {
    expect(resolveRowStep(Number.NaN, 96, 10)).toBe(106);
    expect(resolveRowStep(112, 96, 14)).toBe(126);
  });

  it("rejects a resize collision and accepts an available resize", () => {
    const layout = [item("a", 0, 0), item("b", 1, 0)];
    expect(resizeItem(layout, "a", 2, 1, 4)).toEqual(layout);
    const resized = resizeItem(layout, "b", 2, 1, 4);
    expect(resized.find((entry) => entry.id === "b")?.position.width).toBe(2);
    expect(hasLayoutCollisions(resized, 4)).toBe(false);
  });
});
