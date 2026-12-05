import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { VirtualList } from "../src/components/VirtualList";
import { calculateVirtualRange } from "../src/components/virtual-range";
import { createLargeInstallationFixture } from "../src/mock/large-installation";

describe("large-list virtualisation", () => {
  it("renders only the viewport and overscan at the start", () => {
    expect(calculateVirtualRange(2000, 0, 720, 120, 4)).toEqual({ start: 0, end: 10 });
  });

  it("keeps a bounded window deep into a 2,000-item list", () => {
    const range = calculateVirtualRange(2000, 120_000, 720, 120, 4);
    expect(range).toEqual({ start: 996, end: 1010 });
    expect(range.end - range.start).toBeLessThan(20);
  });

  it("clamps the final window and handles empty lists", () => {
    expect(calculateVirtualRange(2000, 239_500, 720, 120, 4)).toEqual({ start: 1991, end: 2000 });
    expect(calculateVirtualRange(0, 0, 720, 120)).toEqual({ start: 0, end: 0 });
  });

  it("provides a deterministic 2,000-entity mixed-domain fixture", () => {
    const fixture = createLargeInstallationFixture();
    expect(fixture.registries.entities).toHaveLength(2000);
    expect(Object.keys(fixture.states)).toHaveLength(2000);
    expect(new Set(fixture.registries.entities.map((entity) => entity.entity_id.split(".")[0])).size).toBe(5);
  });

  it("mounts a bounded number of DOM rows for all 2,000 entities", () => {
    const items = Array.from({ length: 2000 }, (_, index) => `entity-${index}`);
    render(<VirtualList items={items} itemHeight={120} height={720} ariaLabel="Performance fixture" getKey={(item) => item} renderItem={(item) => <span>{item}</span>} />);
    const list = screen.getByRole("list", { name: "Performance fixture" });
    expect(screen.getAllByRole("listitem")).toHaveLength(10);
    fireEvent.scroll(list, { target: { scrollTop: 120_000 } });
    expect(screen.getAllByRole("listitem")).toHaveLength(14);
    expect(screen.getByText("entity-1000")).toBeInTheDocument();
  });
});
