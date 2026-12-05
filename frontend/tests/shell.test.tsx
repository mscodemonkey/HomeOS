import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MockHomeAssistantAdapter } from "../src/mock/mock-adapter";
import { HomeOSShell } from "../src/shell/HomeOSShell";

describe("HomeOSShell", () => {
  it("renders a navigable mock shell from the app registry", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    expect(await screen.findByRole("heading", { name: "Good evening" })).toBeVisible();
    expect(screen.getByRole("button", { name: /Lights:/ })).toBeVisible();
    fireEvent.click(screen.getAllByRole("button", { name: /Settings/ })[0]!);
    expect(screen.getByRole("heading", { name: "Settings" })).toBeVisible();
  });

  it("supports explicit theme and glass quality controls", async () => {
    render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getAllByRole("button", { name: /Settings/ })[0]!);
    fireEvent.click(screen.getByRole("button", { name: "dark" }));
    fireEvent.click(screen.getByRole("button", { name: "opaque" }));
    expect(document.documentElement.dataset.homeosTheme).toBe("dark");
    expect(document.documentElement.dataset.homeosGlass).toBe("opaque");
    expect(document.querySelector(".homeos-shell")).toHaveAttribute("data-homeos-theme", "dark");
    expect(document.querySelector(".homeos-shell")).toHaveAttribute("data-homeos-glass", "opaque");
  });

  it("keeps Phase 0 diagnostics reachable from settings", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getAllByRole("button", { name: /Settings/ })[0]!);
    fireEvent.click(screen.getByRole("button", { name: /Open diagnostics/ }));
    expect(screen.getByRole("heading", { name: "Technical validation" })).toBeVisible();
    expect(container.querySelector("style")).toBeInTheDocument();
  });

  it("supports entity exclusion and revision-safe saving", async () => {
    const { container } = render(<HomeOSShell adapter={new MockHomeAssistantAdapter()} />);
    fireEvent.click(screen.getByRole("button", { name: /Manage entities/ }));
    expect(container.querySelector("style")).toBeInTheDocument();
    const included = await screen.findAllByRole("button", { name: "Included" });
    fireEvent.click(included[0]!);
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByText("Saved revision 1.")).toBeVisible();
  });
});
