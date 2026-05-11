import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Tab, TabList } from "./Tab";

describe("Tab", () => {
  it("renders the provided label", () => {
    render(<Tab>Label</Tab>);
    expect(screen.getByRole("tab", { name: "Label" })).toBeInTheDocument();
  });

  it("defaults to type='button' so it does not submit forms", () => {
    render(<Tab>Safe</Tab>);
    expect(screen.getByRole("tab", { name: "Safe" })).toHaveAttribute(
      "type",
      "button"
    );
  });

  it("fires onClick when clicked", () => {
    const onClick = vi.fn();
    render(<Tab onClick={onClick}>Clickable</Tab>);
    fireEvent.click(screen.getByRole("tab", { name: "Clickable" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onClick when disabled", () => {
    const onClick = vi.fn();
    render(
      <Tab onClick={onClick} disabled>
        Off
      </Tab>
    );
    fireEvent.click(screen.getByRole("tab", { name: "Off" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("does not fire onClick when state='disabled'", () => {
    const onClick = vi.fn();
    render(
      <Tab onClick={onClick} state="disabled">
        Off
      </Tab>
    );
    fireEvent.click(screen.getByRole("tab", { name: "Off" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("marks the disabled tab via the disabled attribute and aria-disabled", () => {
    render(<Tab disabled>Off</Tab>);
    const tab = screen.getByRole("tab", { name: "Off" });
    expect(tab).toBeDisabled();
    expect(tab.getAttribute("aria-disabled")).toBe("true");
    expect(tab.getAttribute("data-tab-state")).toBe("disabled");
  });

  it("reflects aria-selected when selected is true", () => {
    render(<Tab selected>Active</Tab>);
    const tab = screen.getByRole("tab", { name: "Active" });
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(tab.getAttribute("data-tab-state")).toBe("focused");
  });

  it("renders the leading icon for size='md'", () => {
    render(
      <Tab size="md" icon="ticket">
        With icon
      </Tab>
    );
    const tab = screen.getByRole("tab", { name: "With icon" });
    const svg = tab.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("data-icon")).toBe("ticket");
  });

  it("renders the leading icon for size='lg'", () => {
    render(
      <Tab size="lg" icon="ticket">
        Big tab
      </Tab>
    );
    const tab = screen.getByRole("tab", { name: "Big tab" });
    expect(tab.querySelector("svg")).not.toBeNull();
  });

  it("never renders an icon for size='sm'", () => {
    render(
      <Tab size="sm" icon="ticket">
        menu
      </Tab>
    );
    const tab = screen.getByRole("tab", { name: "menu" });
    expect(tab.querySelector("svg")).toBeNull();
  });

  it("exposes data attributes for size and effective state", () => {
    render(
      <Tab size="lg" state="hover">
        Tagged
      </Tab>
    );
    const tab = screen.getByRole("tab", { name: "Tagged" });
    expect(tab.getAttribute("data-tab-size")).toBe("lg");
    expect(tab.getAttribute("data-tab-state")).toBe("hover");
  });

  it("explicit state prop overrides selected/disabled-derived state", () => {
    render(
      <Tab selected state="default">
        Override
      </Tab>
    );
    const tab = screen.getByRole("tab", { name: "Override" });
    expect(tab.getAttribute("data-tab-state")).toBe("default");
  });
});

describe("TabList", () => {
  it("exposes role='tablist'", () => {
    render(
      <TabList>
        <Tab>One</Tab>
        <Tab>Two</Tab>
      </TabList>
    );
    expect(screen.getByRole("tablist")).toBeInTheDocument();
  });

  it("renders a divider between each pair of tabs", () => {
    const { container } = render(
      <TabList>
        <Tab>One</Tab>
        <Tab>Two</Tab>
        <Tab>Three</Tab>
        <Tab>Four</Tab>
      </TabList>
    );
    const dividers = container.querySelectorAll("[data-tab-divider]");
    // 4 tabs → 3 dividers
    expect(dividers.length).toBe(3);
  });

  it("omits dividers when withDividers is false", () => {
    const { container } = render(
      <TabList withDividers={false}>
        <Tab>One</Tab>
        <Tab>Two</Tab>
      </TabList>
    );
    expect(container.querySelectorAll("[data-tab-divider]").length).toBe(0);
  });

  it("renders the same number of tabs it was given", () => {
    render(
      <TabList>
        <Tab>One</Tab>
        <Tab>Two</Tab>
        <Tab>Three</Tab>
      </TabList>
    );
    expect(screen.getAllByRole("tab")).toHaveLength(3);
  });
});
