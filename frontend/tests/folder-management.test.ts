import { describe, expect, it } from "vitest";
import type { HomeScreenConfiguration, HomeScreenItem } from "../src/core/services/adapter";
import { addFolderMember, createFolder, deleteFolder, removeFolderMember, renameFolder, reorderFolderMember, visiblePageItems } from "../src/home-screen/folder-management";

const app = (appId: string, x: number): HomeScreenItem => ({ id: `app-${appId}`, type: "app", appId, position: { x, y: 0, width: 1, height: 1 } });
const initial = (): HomeScreenConfiguration => ({ pages: [{ id: "main", name: "Home", items: [app("sensors", 0), app("security", 1), app("cameras", 2), app("lights", 3)] }], dock: ["app-lights"] });

describe("home-screen folder management", () => {
  it("creates a folder without deleting stable app launchers", () => {
    const created = createFolder(initial(), "main", "folder-monitoring", "Monitoring", ["sensors", "cameras"]);
    const page = created.pages[0]!;
    expect(page.items.filter((item) => item.type === "app")).toHaveLength(4);
    expect(page.items.find((item) => item.id === "folder-monitoring")).toMatchObject({ name: "Monitoring", appIds: ["sensors", "cameras"] });
    expect(visiblePageItems(page).map((item) => item.id)).toEqual(["app-security", "app-lights", "folder-monitoring"]);
  });

  it("renames, reorders, adds and removes folder members", () => {
    let configuration = createFolder(initial(), "main", "folder-monitoring", "Monitoring", ["sensors", "cameras"]);
    configuration = renameFolder(configuration, "main", "folder-monitoring", "Status");
    configuration = addFolderMember(configuration, "main", "folder-monitoring", "security");
    configuration = reorderFolderMember(configuration, "main", "folder-monitoring", "security", "up");
    configuration = removeFolderMember(configuration, "main", "folder-monitoring", "sensors");
    const folder = configuration.pages[0]!.items.find((item) => item.id === "folder-monitoring");
    expect(folder).toMatchObject({ name: "Status", appIds: ["security", "cameras"] });
    expect(visiblePageItems(configuration.pages[0]!).some((item) => item.id === "app-sensors")).toBe(true);
  });

  it("refuses dock members and reveals every app when deleting a folder", () => {
    const unchanged = createFolder(initial(), "main", "folder-bad", "Bad", ["lights"]);
    expect(unchanged).toEqual(initial());
    const created = createFolder(initial(), "main", "folder-monitoring", "Monitoring", ["sensors", "security"]);
    const deleted = deleteFolder(created, "main", "folder-monitoring");
    expect(visiblePageItems(deleted.pages[0]!).filter((item) => item.type === "app")).toHaveLength(4);
  });
});
