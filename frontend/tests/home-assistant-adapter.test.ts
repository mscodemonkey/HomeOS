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
});
