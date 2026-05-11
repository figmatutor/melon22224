/**
 * Vitest + jsdom is not yet configured at the project level (the existing
 * `LoginPanel.test.tsx` documents the same caveat). The tests below are
 * written against the documented public contract so they run unchanged
 * once the test runner is enabled.
 */

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { DisplayKeyword } from "./DisplayKeyword";

describe("DisplayKeyword", () => {
  it("renders the default label, rank, and keyword", () => {
    const { container } = render(
      <DisplayKeyword
        keyword="LE SSERAFIM (르세라핌)"
        rank={4}
        trend={{ direction: "up", delta: 8 }}
      />
    );
    expect(container.textContent).toContain("인기 검색어");
    expect(container.textContent).toContain("4");
    expect(container.textContent).toContain("LE SSERAFIM (르세라핌)");
    expect(container.textContent).toContain("8");
  });

  it("respects a custom label", () => {
    const { container } = render(
      <DisplayKeyword label="실시간 검색어" keyword="aespa" />
    );
    expect(container.textContent).toContain("실시간 검색어");
  });

  it("omits the rank when not provided", () => {
    const { container } = render(<DisplayKeyword keyword="IVE" />);
    expect(container.textContent).toContain("IVE");
    expect(container.textContent).not.toContain("4");
  });

  it("omits the trend block when no trend prop is provided", () => {
    const { container } = render(<DisplayKeyword keyword="IVE" rank={1} />);
    expect(container.querySelector("[data-display-keyword-trend]")).toBeNull();
  });

  it("renders a trend block tagged with the direction", () => {
    const { container } = render(
      <DisplayKeyword
        keyword="aespa"
        rank={1}
        trend={{ direction: "down", delta: 2 }}
      />
    );
    const trend = container.querySelector(
      "[data-display-keyword-trend='down']"
    );
    expect(trend).toBeTruthy();
  });

  it("hides the delta number for new entries", () => {
    const { container } = render(
      <DisplayKeyword keyword="RIIZE" rank={9} trend={{ direction: "new" }} />
    );
    const trend = container.querySelector("[data-display-keyword-trend='new']");
    expect(trend).toBeTruthy();
    // No delta number rendered for new entries.
    expect(trend?.textContent ?? "").toBe("");
  });

  it("forwards arbitrary HTML attributes to the root", () => {
    const { container } = render(
      <DisplayKeyword keyword="test" data-testid="trending" />
    );
    expect(container.querySelector("[data-testid='trending']")).toBeTruthy();
  });
});
