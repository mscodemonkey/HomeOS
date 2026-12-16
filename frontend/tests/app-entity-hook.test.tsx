import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useAppEntities } from "../src/apps/framework/useAppEntities";
import { MockHomeAssistantAdapter } from "../src/mock/mock-adapter";

class RecoveringAdapter extends MockHomeAssistantAdapter {
  private ready = false;
  private callback: (() => void) | undefined;

  override getEntity(entityId: string) { return this.ready ? super.getEntity(entityId) : undefined; }
  override subscribe(callback: () => void) { this.callback = callback; return () => { this.callback = undefined; }; }
  recover() { this.ready = true; this.callback?.(); }
}

function EntityName({ adapter }: { adapter: RecoveringAdapter }) {
  const { entities } = useAppEntities(adapter, "climate", ["climate"]);
  return <span>{entities[0]?.displayName}</span>;
}

describe("useAppEntities", () => {
  it("re-resolves friendly names when live HA state arrives after startup", async () => {
    const adapter = new RecoveringAdapter();
    render(<EntityName adapter={adapter} />);
    expect(await screen.findByText("climate.living_room")).toBeVisible();
    act(() => adapter.recover());
    expect(await screen.findByText("Living room")).toBeVisible();
  });
});
