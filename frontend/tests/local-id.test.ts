import { describe, expect, it } from "vitest";
import { createLocalId } from "../src/core/ids/local-id";

describe("local configuration IDs", () => {
  it("uses randomUUID when the secure-context API is available", () => {
    expect(createLocalId("group", { randomUUID: () => "stable-uuid" })).toBe("group-stable-uuid");
  });

  it("falls back to a local non-cryptographic ID on HTTP installations", () => {
    expect(createLocalId("rule", null, () => 1_700_000_000_000, () => 0.5)).toMatch(/^rule-[a-z0-9]+-[a-z0-9]+$/);
  });
});
