import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { ChartList, type ChartListItem } from "./ChartList";

const items: ChartListItem[] = [
  { rank: 1, song: "Song 1", artist: "Artist 1" },
  { rank: 2, song: "Song 2", artist: "Artist 2" },
  { rank: 3, song: "Song 3", artist: "Artist 3" },
];

describe("ChartList", () => {
  it("renders a row per item", () => {
    const { container } = render(<ChartList items={items} />);
    const rows = container.querySelectorAll("[data-chart-rank]");
    expect(rows.length).toBe(3);
  });

  it("makes the first row active and the rest default", () => {
    const { container } = render(<ChartList items={items} />);
    const rows = container.querySelectorAll("[data-chart-rank]");
    expect(rows[0].getAttribute("data-chart-rank-state")).toBe("active");
    expect(rows[1].getAttribute("data-chart-rank-state")).toBe("default");
    expect(rows[2].getAttribute("data-chart-rank-state")).toBe("default");
  });

  it("alternates row background between white and grey", () => {
    const { container } = render(<ChartList items={items} />);
    const rows = container.querySelectorAll("[data-chart-rank]");
    expect(rows[0].getAttribute("data-chart-rank-style")).toBe("white");
    expect(rows[1].getAttribute("data-chart-rank-style")).toBe("grey");
    expect(rows[2].getAttribute("data-chart-rank-style")).toBe("white");
  });

  it("renders the empty state when items is empty", () => {
    const { container } = render(<ChartList items={[]} />);
    expect(container.querySelector("[data-chart-list-empty]")).not.toBeNull();
    expect(container.querySelectorAll("[data-chart-rank]").length).toBe(0);
  });

  it("renders a custom empty state node", () => {
    const { container } = render(<ChartList items={[]} emptyState="No data" />);
    expect(container.textContent).toContain("No data");
  });

  it("renders the default 3 tabs above the rows", () => {
    const { container } = render(<ChartList items={items} />);
    const tabs = container.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(3);
  });

  it("calls onTabChange when a tab is clicked", () => {
    const onTabChange = vi.fn();
    const { container } = render(
      <ChartList items={items} onTabChange={onTabChange} />
    );
    const popTab = container.querySelector(
      '[data-tab-id="pop"]'
    ) as HTMLButtonElement;
    fireEvent.click(popTab);
    expect(onTabChange).toHaveBeenCalledWith("pop");
  });

  it("respects the controlled `activeTab` prop", () => {
    const { container } = render(
      <ChartList items={items} activeTab="artist" />
    );
    const focused = container.querySelector('[data-chart-tab-state="focused"]');
    expect(focused?.getAttribute("data-tab-id")).toBe("artist");
  });

  it("respects per-item state override", () => {
    const overrideItems: ChartListItem[] = [
      { rank: 1, song: "S1", artist: "A1", state: "default" },
      { rank: 2, song: "S2", artist: "A2", state: "active" },
    ];
    const { container } = render(<ChartList items={overrideItems} />);
    const rows = container.querySelectorAll("[data-chart-rank]");
    expect(rows[0].getAttribute("data-chart-rank-state")).toBe("default");
    expect(rows[1].getAttribute("data-chart-rank-state")).toBe("active");
  });
});
