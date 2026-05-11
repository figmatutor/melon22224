/**
 * Vitest + jsdom is not yet configured at the project level (the existing
 * `LoginPanel.test.tsx` documents the same caveat). The tests below are
 * written against the documented public contract so they will run unchanged
 * once the test runner is enabled.
 */

import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { Gnbmenu, type GnbmenuItem } from "./Gnbmenu";

const PRIMARY_ITEMS: GnbmenuItem[] = [
  { id: "today", label: "투데이" },
  { id: "chart", label: "차트" },
  { id: "latest", label: "최신음악" },
];

const TRAILING_ITEM: GnbmenuItem = { id: "more", label: "더보기" };

describe("Gnbmenu", () => {
  it("renders every primary item label", () => {
    const { container } = render(<Gnbmenu items={PRIMARY_ITEMS} />);
    PRIMARY_ITEMS.forEach((item) => {
      expect(container.textContent).toContain(item.label as string);
    });
  });

  it("renders the trailing item when provided", () => {
    const { container } = render(
      <Gnbmenu items={PRIMARY_ITEMS} trailingItem={TRAILING_ITEM} />
    );
    expect(container.textContent).toContain("더보기");
  });

  it("omits the trailing slot when trailingItem is undefined", () => {
    const { container } = render(<Gnbmenu items={PRIMARY_ITEMS} />);
    expect(container.textContent).not.toContain("더보기");
  });

  it("invokes onSelect with the item id when a tab is clicked", () => {
    const onSelect = vi.fn();
    const { getAllByRole } = render(
      <Gnbmenu items={PRIMARY_ITEMS} onSelect={onSelect} />
    );
    // The second tab corresponds to "차트" (index 1).
    fireEvent.click(getAllByRole("tab")[1]);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith("chart", expect.anything());
  });

  it("does not invoke onSelect when a disabled item is clicked", () => {
    const onSelect = vi.fn();
    const items = PRIMARY_ITEMS.map((it) =>
      it.id === "latest" ? { ...it, disabled: true } : it
    );
    const { getAllByRole } = render(
      <Gnbmenu items={items} onSelect={onSelect} />
    );
    // Index 2 is "최신음악" — disabled.
    fireEvent.click(getAllByRole("tab")[2]);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("marks the selected item with aria-selected=true", () => {
    const { getAllByRole } = render(
      <Gnbmenu items={PRIMARY_ITEMS} selectedId="chart" />
    );
    const tabs = getAllByRole("tab");
    expect(tabs[1].getAttribute("aria-selected")).toBe("true");
    expect(tabs[0].getAttribute("aria-selected")).toBe("false");
  });

  it("invokes onNavigate with href and id when an href item is clicked", () => {
    const onSelect = vi.fn();
    const onNavigate = vi.fn();
    const items: GnbmenuItem[] = [
      { id: "today", label: "투데이", href: "/today" },
    ];
    const { getAllByRole } = render(
      <Gnbmenu items={items} onSelect={onSelect} onNavigate={onNavigate} />
    );
    fireEvent.click(getAllByRole("tab")[0]);
    expect(onSelect).toHaveBeenCalledWith("today", expect.anything());
    expect(onNavigate).toHaveBeenCalledWith("/today", "today");
  });

  it("renders a <nav> with the default accessible name", () => {
    const { getByRole } = render(<Gnbmenu items={PRIMARY_ITEMS} />);
    expect(getByRole("navigation", { name: "주요 메뉴" })).toBeTruthy();
  });

  it("respects a custom aria-label", () => {
    const { getByRole } = render(
      <Gnbmenu items={PRIMARY_ITEMS} aria-label="GNB" />
    );
    expect(getByRole("navigation", { name: "GNB" })).toBeTruthy();
  });

  it("renders the trailing item as a clickable tab", () => {
    const onSelect = vi.fn();
    const { getAllByRole } = render(
      <Gnbmenu
        items={PRIMARY_ITEMS}
        trailingItem={TRAILING_ITEM}
        onSelect={onSelect}
      />
    );
    const tabs = getAllByRole("tab");
    // Trailing tab is the last tab in the document order.
    fireEvent.click(tabs[tabs.length - 1]);
    expect(onSelect).toHaveBeenCalledWith("more", expect.anything());
  });
});
