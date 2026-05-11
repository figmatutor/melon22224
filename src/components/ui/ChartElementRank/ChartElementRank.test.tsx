import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ChartElementRank } from "./ChartElementRank";

describe("ChartElementRank", () => {
  it("renders rank, song and artist", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="Song A" artist="Artist B" />
    );
    const root = container.querySelector("[data-chart-rank]");
    expect(root?.textContent).toContain("1");
    expect(root?.textContent).toContain("Song A");
    expect(root?.textContent).toContain("Artist B");
  });

  it("defaults to state=default and styleVariant=white", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="s" artist="a" />
    );
    const root = container.querySelector("[data-chart-rank]");
    expect(root?.getAttribute("data-chart-rank-state")).toBe("default");
    expect(root?.getAttribute("data-chart-rank-style")).toBe("white");
  });

  it("does not render the thumbnail in default state", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="s" artist="a" state="default" />
    );
    expect(container.querySelector("[data-chart-thumb]")).toBeNull();
  });

  it("renders the thumbnail in active state", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="s" artist="a" state="active" />
    );
    expect(container.querySelector("[data-chart-thumb]")).not.toBeNull();
  });

  it("shows the change indicator with absolute value", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="s" artist="a" change={-3} />
    );
    const change = container.querySelector("[data-chart-rank-change]");
    expect(change?.textContent).toContain("▼");
    expect(change?.textContent).toContain("3");
  });

  it("shows '-' when change is 0", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="s" artist="a" change={0} />
    );
    const change = container.querySelector("[data-chart-rank-change]");
    expect(change?.textContent).toContain("-");
  });

  it("shows ▲ when change is positive", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="s" artist="a" change={5} />
    );
    const change = container.querySelector("[data-chart-rank-change]");
    expect(change?.textContent).toContain("▲");
    expect(change?.textContent).toContain("5");
  });

  it("respects styleVariant=grey via data attribute", () => {
    const { container } = render(
      <ChartElementRank rank={1} song="s" artist="a" styleVariant="grey" />
    );
    const root = container.querySelector("[data-chart-rank]");
    expect(root?.getAttribute("data-chart-rank-style")).toBe("grey");
  });
});
