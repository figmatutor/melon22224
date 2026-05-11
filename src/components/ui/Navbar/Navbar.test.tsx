/**
 * Vitest + jsdom is not yet configured at the project level (the existing
 * `LoginPanel.test.tsx` documents the same caveat). The tests below are
 * written against the documented public contract so they run unchanged
 * once the test runner is enabled.
 */

import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { Navbar, type NavbarUtilItem } from "./Navbar";
import type { GnbmenuItem } from "../Gnbmenu/Gnbmenu";

const GNB_ITEMS: GnbmenuItem[] = [
  { id: "today", label: "투데이" },
  { id: "chart", label: "차트" },
];

const TRAILING_UTILS: NavbarUtilItem[] = [
  { id: "ticket", label: "티켓", icon: "ticket" },
  { id: "more", label: "더보기" },
];

describe("Navbar", () => {
  it("renders the embedded SearchBar with the provided placeholder", () => {
    const { container } = render(
      <Navbar
        gnbItems={GNB_ITEMS}
        searchBarProps={{ placeholder: "검색어를 입력하세요" }}
      />
    );
    const input = container.querySelector(
      "input[type='search']"
    ) as HTMLInputElement | null;
    expect(input).not.toBeNull();
    expect(input?.placeholder).toBe("검색어를 입력하세요");
  });

  it("renders all GNB items", () => {
    const { container } = render(<Navbar gnbItems={GNB_ITEMS} />);
    expect(container.textContent).toContain("투데이");
    expect(container.textContent).toContain("차트");
  });

  it("renders the trending keyword block when provided", () => {
    const { container } = render(
      <Navbar
        gnbItems={GNB_ITEMS}
        trendingKeyword={{
          keyword: "aespa",
          rank: 1,
          trend: { direction: "up", delta: 3 },
        }}
      />
    );
    expect(container.textContent).toContain("인기 검색어");
    expect(container.textContent).toContain("aespa");
  });

  it("does not render the trending block when trendingKeyword is null", () => {
    const { container } = render(
      <Navbar gnbItems={GNB_ITEMS} trendingKeyword={null} />
    );
    expect(container.textContent).not.toContain("인기 검색어");
  });

  it("calls onUtilSelect when a util tab is clicked", () => {
    const onUtilSelect = vi.fn();
    const { container } = render(
      <Navbar
        gnbItems={GNB_ITEMS}
        trailingUtilItems={TRAILING_UTILS}
        onUtilSelect={onUtilSelect}
      />
    );
    const ticket = container.querySelector("[data-navbar-util='ticket']");
    expect(ticket).toBeTruthy();
    fireEvent.click(ticket as Element);
    expect(onUtilSelect).toHaveBeenCalledWith("ticket", expect.anything());
  });

  it("does not call onUtilSelect when a disabled util item is clicked", () => {
    const onUtilSelect = vi.fn();
    const items: NavbarUtilItem[] = [
      { id: "ticket", label: "티켓", icon: "ticket", disabled: true },
    ];
    const { container } = render(
      <Navbar
        gnbItems={GNB_ITEMS}
        trailingUtilItems={items}
        onUtilSelect={onUtilSelect}
      />
    );
    const ticket = container.querySelector("[data-navbar-util='ticket']");
    fireEvent.click(ticket as Element);
    expect(onUtilSelect).not.toHaveBeenCalled();
  });

  it("calls onGnbSelect when a GNB item is clicked", () => {
    const onGnbSelect = vi.fn();
    const { getAllByRole } = render(
      <Navbar gnbItems={GNB_ITEMS} onGnbSelect={onGnbSelect} />
    );
    // The GNB tabs are rendered inside the inner Gnbmenu; both util tabs
    // (when present) and GNB tabs share role="tab", so we filter by data
    // attribute via getAllByRole and look for the labelled match.
    const tabs = getAllByRole("tab");
    const chartTab = tabs.find((tab) => tab.textContent?.includes("차트"));
    expect(chartTab).toBeTruthy();
    fireEvent.click(chartTab as Element);
    expect(onGnbSelect).toHaveBeenCalledWith("chart", expect.anything());
  });

  it("renders a <header> element with an accessible name", () => {
    const { getByRole } = render(<Navbar gnbItems={GNB_ITEMS} />);
    expect(getByRole("banner", { name: "사이트 헤더" })).toBeTruthy();
  });

  it("respects a custom aria-label", () => {
    const { getByRole } = render(
      <Navbar gnbItems={GNB_ITEMS} aria-label="Top App Bar" />
    );
    expect(getByRole("banner", { name: "Top App Bar" })).toBeTruthy();
  });
});
