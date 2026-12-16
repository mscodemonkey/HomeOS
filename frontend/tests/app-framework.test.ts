import { describe, expect, it } from "vitest";
import { appRegistry, getAppDefinition } from "../src/apps/registry";
import { defineHomeOSApp } from "../src/apps/framework/types";

describe("HomeOS app framework", () => {
  it("discovers bundled app manifests without shell routing", () => {
    const lights = getAppDefinition("lights");
    expect(lights?.kind).toBe("app");
    expect(lights?.load).toBeTypeOf("function");
    expect(lights?.icon).toBe("mdi:lightbulb");
    expect(lights?.iconTheme).toMatchObject({ gradientStart: "#ffd43b", gradientEnd: "#ff9f0a" });
    expect(appRegistry.filter((app) => app.id === "lights")).toHaveLength(1);
    const climate = getAppDefinition("climate");
    expect(climate?.kind).toBe("app");
    expect(climate?.load).toBeTypeOf("function");
    expect(climate?.icon).toBe("mdi:air-conditioner");
    expect(appRegistry.filter((app) => app.id === "climate")).toHaveLength(1);
  });

  it("validates app ids and executable module loaders", () => {
    expect(() => defineHomeOSApp({ id: "Bad App", name: "Bad", description: "Bad app", icon: "x", domains: [], phase: 4, kind: "placeholder" })).toThrow(/Invalid HomeOS app id/);
    expect(() => defineHomeOSApp({ id: "missing-loader", name: "Missing", description: "Missing loader", icon: "x", domains: [], phase: 4, kind: "app" })).toThrow(/requires a module loader/);
    expect(() => defineHomeOSApp({ id: "missing-theme", name: "Missing", description: "Missing theme", icon: "x", domains: [], phase: 4, kind: "app", load: async () => ({ default: () => null }) })).toThrow(/icon colour scheme/);
  });
});
