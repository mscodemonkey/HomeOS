import { describe, expect, it } from "vitest";
import type { HomeScreenConfiguration } from "../src/core/services/adapter";
import { addAppLauncher, removeAppLauncher, setDockMembership } from "../src/home-screen/launcher-management";

const initial = (): HomeScreenConfiguration => ({ pages: [{ id: "main", name: "Home", items: [{ id: "lights", type: "app", appId: "lights", position: { x: 0, y: 0, width: 1, height: 1 } }] }], dock: [] });

describe("launcher management", () => {
  it("adds each app at most once", () => {
    const added = addAppLauncher(initial(), "main", "climate", "climate", 4);
    expect(added.pages[0]!.items).toHaveLength(2);
    expect(addAppLauncher(added, "main", "duplicate", "climate", 4)).toBe(added);
  });

  it("removes launcher, dock reference and folder membership without app configuration", () => {
    const configuration = initial();
    configuration.pages[0]!.items.push({ id: "folder", type: "folder", name: "Room", appIds: ["lights"], position: { x: 1, y: 0, width: 1, height: 1 } });
    configuration.dock = ["lights"];
    const removed = removeAppLauncher(configuration, "lights");
    expect(removed.pages[0]!.items).toEqual([]);
    expect(removed.dock).toEqual([]);
  });

  it("adds and removes bounded dock membership", () => {
    const docked = setDockMembership(initial(), "lights", true);
    expect(docked.dock).toEqual(["lights"]);
    expect(setDockMembership(docked, "lights", false).dock).toEqual([]);
  });
});
