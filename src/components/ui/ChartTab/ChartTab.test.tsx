import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ChartTab } from "./ChartTab";

describe("ChartTab", () => {
  it("renders a button with role=tab", () => {
    const { getByRole } = render(<ChartTab>Label</ChartTab>);
    const tab = getByRole("tab");
    expect(tab.tagName).toBe("BUTTON");
    expect(tab.textContent).toContain("Label");
  });

  it("defaults to state=default when neither state nor selected is provided", () => {
    const { container } = render(<ChartTab>Label</ChartTab>);
    const tab = container.querySelector('[role="tab"]');
    expect(tab?.getAttribute("data-chart-tab-state")).toBe("default");
    expect(tab?.getAttribute("aria-selected")).toBe("false");
  });

  it("derives focused state from selected=true", () => {
    const { container } = render(<ChartTab selected>Label</ChartTab>);
    const tab = container.querySelector('[role="tab"]');
    expect(tab?.getAttribute("data-chart-tab-state")).toBe("focused");
    expect(tab?.getAttribute("aria-selected")).toBe("true");
  });

  it("explicit state prop overrides selected", () => {
    const { container } = render(
      <ChartTab state="default" selected>
        Label
      </ChartTab>
    );
    const tab = container.querySelector('[role="tab"]');
    expect(tab?.getAttribute("data-chart-tab-state")).toBe("default");
  });

  it("renders an icon when `icon` is a registered icon name", () => {
    const { container } = render(<ChartTab icon="star">아티스트</ChartTab>);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("data-icon")).toBe("star");
  });

  it("does not render an icon when `icon` is undefined", () => {
    const { container } = render(<ChartTab>Label</ChartTab>);
    expect(container.querySelector("svg")).toBeNull();
  });
});
