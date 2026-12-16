import { describe, expect, it, vi } from "vitest";
import { InjectedHomeAssistantAdapter } from "../src/core/connection/home-assistant-adapter";
import type { HassLike } from "../src/types/home-assistant";

describe("InjectedHomeAssistantAdapter", () => {
  it("sends service targets through the authenticated WebSocket contract", async () => {
    const sendMessagePromise = vi.fn().mockResolvedValue({});
    const hass: HassLike = {
      connection: { sendMessagePromise },
      states: {},
      callService: vi.fn(),
    };
    const adapter = new InjectedHomeAssistantAdapter(hass);

    const result = await adapter.callService({
      domain: "light",
      service: "turn_off",
      target: { entity_id: "light.test" },
    });

    expect(result.success).toBe(true);
    expect(sendMessagePromise).toHaveBeenCalledWith({
      type: "call_service",
      domain: "light",
      service: "turn_off",
      service_data: {},
      target: { entity_id: "light.test" },
      return_response: false,
    });
  });

  it("reconciles an entity from a fresh Home Assistant state query", async () => {
    const stale = { entity_id: "light.test", state: "off", attributes: {}, last_changed: "2026-12-16T00:00:00Z", last_updated: "2026-12-16T00:00:00Z" };
    const fresh = { ...stale, state: "on", last_changed: "2026-12-16T00:00:01Z", last_updated: "2026-12-16T00:00:01Z" };
    const sendMessagePromise = vi.fn().mockResolvedValue([fresh]);
    const hass: HassLike = { connection: { sendMessagePromise }, states: { "light.test": stale }, callService: vi.fn() };
    const adapter = new InjectedHomeAssistantAdapter(hass);

    await expect(adapter.refreshEntity("light.test")).resolves.toEqual(fresh);
    expect(sendMessagePromise).toHaveBeenCalledWith({ type: "get_states" });
    expect(adapter.getEntity("light.test")?.state).toBe("on");
  });
});
