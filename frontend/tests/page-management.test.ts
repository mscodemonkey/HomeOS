import { describe, expect, it } from "vitest";
import type { HomeScreenConfiguration, HomeScreenItem } from "../src/core/services/adapter";
import { addPage, deletePage, moveItemBetweenPages, renamePage, reorderPage } from "../src/home-screen/page-management";

const app = (id: string, x: number, y: number): HomeScreenItem => ({ id, type: "app", appId: id, position: { x, y, width: 1, height: 1 } });
const initial = (): HomeScreenConfiguration => ({ pages: [{ id: "main", name: "Home", items: [app("lights", 0, 0), app("sensors", 1, 0)] }], dock: ["lights"] });

describe("home-screen page management", () => {
  it("adds, renames and reorders pages with stable IDs", () => {
    const added = addPage(initial(), "page-upstairs", " Upstairs ");
    expect(added.pages[1]).toEqual({ id: "page-upstairs", name: "Upstairs", items: [] });
    const renamed = renamePage(added, "page-upstairs", "Bedrooms");
    expect(reorderPage(renamed, "page-upstairs", "left").pages.map((page) => page.name)).toEqual(["Bedrooms", "Home"]);
  });

  it("moves non-dock launchers between pages without collisions", () => {
    const added = addPage(initial(), "second", "Second");
    const seeded = { ...added, pages: [added.pages[0]!, { ...added.pages[1]!, items: [app("other", 1, 0)] }] };
    const moved = moveItemBetweenPages(seeded, "sensors", "main", "second", 4);
    expect(moved.pages[0]!.items.map((item) => item.id)).toEqual(["lights"]);
    expect(moved.pages[1]!.items.find((item) => item.id === "sensors")?.position).toEqual({ x: 0, y: 0, width: 1, height: 1 });
    expect(moveItemBetweenPages(seeded, "lights", "main", "second", 4)).toBe(seeded);
  });

  it("deletes a page by collision-safely merging its items and preserves dock references", () => {
    const added = addPage(initial(), "second", "Second");
    const moved = moveItemBetweenPages(added, "sensors", "main", "second", 4);
    const removed = deletePage(moved, "main", 4);
    expect(removed.pages).toHaveLength(1);
    expect(removed.pages[0]!.items.map((item) => item.id).sort()).toEqual(["lights", "sensors"]);
    expect(removed.dock).toEqual(["lights"]);
    expect(deletePage(removed, "second", 4)).toBe(removed);
  });
});
