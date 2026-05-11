import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { ChartElementTab } from "./ChartElementTab";

describe("ChartElementTab", () => {
  it("renders the default 3 tabs (TOP 100 / POP / 아티스트)", () => {
    const { container } = render(<ChartElementTab />);
    const tabs = container.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(3);
    expect(tabs[0].textContent).toContain("TOP 100");
    expect(tabs[1].textContent).toContain("POP");
    expect(tabs[2].textContent).toContain("아티스트");
  });

  it("uses role=tablist on the container", () => {
    const { container } = render(<ChartElementTab />);
    const list = container.querySelector('[role="tablist"]');
    expect(list).not.toBeNull();
  });

  it("marks the first item active by default", () => {
    const { container } = render(<ChartElementTab />);
    const focused = container.querySelectorAll(
      '[data-chart-tab-state="focused"]'
    );
    expect(focused.length).toBe(1);
    expect(focused[0].textContent).toContain("TOP 100");
  });

  it("respects the `active` prop", () => {
    const { container } = render(<ChartElementTab active="pop" />);
    const focused = container.querySelector('[data-chart-tab-state="focused"]');
    expect(focused?.getAttribute("data-tab-id")).toBe("pop");
  });

  it("calls onChange with the clicked tab id", () => {
    const onChange = vi.fn();
    const { container } = render(<ChartElementTab onChange={onChange} />);
    const artistTab = container.querySelector(
      '[data-tab-id="artist"]'
    ) as HTMLButtonElement;
    fireEvent.click(artistTab);
    expect(onChange).toHaveBeenCalledWith("artist");
  });

  it("renders a custom items array", () => {
    const { container } = render(
      <ChartElementTab
        items={[
          { id: "a", label: "Alpha" },
          { id: "b", label: "Beta" },
        ]}
      />
    );
    const tabs = container.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(2);
    expect(tabs[0].textContent).toContain("Alpha");
    expect(tabs[1].textContent).toContain("Beta");
  });
});
