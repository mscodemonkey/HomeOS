import { describe, expect, it } from "vitest";
import { climateArcSample, temperatureFromArcPoint } from "../src/apps/climate/climate-arc";

describe("Climate temperature arc", () => {
  it("clamps the lower dead zone to the minimum instead of wrapping to maximum", () => {
    expect(temperatureFromArcPoint(100, 236.6, 8, 30, 1)).toBe(8);
  });

  it("clamps the upper side of the dead zone to the maximum", () => {
    expect(temperatureFromArcPoint(200, 236.6, 8, 30, 1)).toBe(30);
  });

  it("maps the top of the shared arc geometry to the midpoint", () => {
    expect(temperatureFromArcPoint(150, 34, 8, 30, 1)).toBe(19);
  });

  it("marks the missing section as a drag-stopping gap", () => {
    expect(climateArcSample(150, 266, 8, 30, 1)).toMatchObject({ inGap: true });
  });
});
