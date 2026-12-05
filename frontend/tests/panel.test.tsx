import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MockHomeAssistantAdapter } from "../src/mock/mock-adapter";
import { PhaseZeroPanel } from "../src/shell/PhaseZeroPanel";

describe("PhaseZeroPanel", () => {
  it("visibly identifies mock mode and requires an entity id", async () => {
    render(<PhaseZeroPanel adapter={new MockHomeAssistantAdapter()} />);
    expect(screen.getByText(/STANDALONE MOCK/)).toBeVisible();
    expect(screen.getByRole("button", { name: /Turn on/ })).toBeDisabled();
    await waitFor(() => expect(screen.getByText("Diagnostics loaded.")).toBeVisible());
  });

  it("asks for confirmation before a light command", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);
    render(<PhaseZeroPanel adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.change(screen.getByLabelText("Test light entity ID"), { target: { value: "light.phase_zero_test" } });
    fireEvent.click(screen.getByRole("button", { name: /Turn on/ }));
    expect(window.confirm).toHaveBeenCalledOnce();
  });

  it("identifies the accepted service without claiming confirmed state", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<PhaseZeroPanel adapter={new MockHomeAssistantAdapter()} />);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Diagnostics loaded"));
    fireEvent.change(screen.getByLabelText("Test light entity ID"), {
      target: { value: "light.phase_zero_test" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Turn on/ }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("turn_on accepted"));
  });
});
