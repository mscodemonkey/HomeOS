import { describe, expect, it, vi } from "vitest";
import { MockHomeAssistantAdapter } from "../src/mock/mock-adapter";

describe("MockHomeAssistantAdapter", () => {
  it("uses the same state/service contract and notifies subscribers", async () => {
    const adapter = new MockHomeAssistantAdapter();
    const listener = vi.fn();
    adapter.subscribe(listener);
    const result = await adapter.callService({
      domain: "light", service: "turn_on", target: { entity_id: "light.phase_zero_test" },
    });
    expect(result.success).toBe(true);
    expect(adapter.getEntity("light.phase_zero_test")?.state).toBe("on");
    expect(listener).toHaveBeenCalledOnce();
  });

  it("rejects non-light and unknown targets", async () => {
    const adapter = new MockHomeAssistantAdapter();
    const result = await adapter.callService({
      domain: "switch", service: "turn_on", target: { entity_id: "switch.unknown" },
    });
    expect(result.success).toBe(false);
  });

  it("detects stale configuration revisions", async () => {
    const adapter = new MockHomeAssistantAdapter();
    await adapter.saveDiagnosticNote(0, "first");
    await expect(adapter.saveDiagnosticNote(0, "stale")).rejects.toThrow("revision conflict");
  });
});
