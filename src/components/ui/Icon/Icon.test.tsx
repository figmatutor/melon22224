/**
 * Vitest + jsdom is not yet configured in this project (see vite.config.ts —
 * no `test` block). The tests below are written to run unchanged once the
 * test runner is enabled. Until then they are kept here so the contract is
 * explicit and reviewable.
 */

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Icon } from "./Icon";
import { iconNames } from "./icons";

describe("Icon", () => {
  it("renders an <svg> for every registered icon name", () => {
    for (const name of iconNames) {
      const { container, unmount } = render(<Icon name={name} />);
      const svg = container.querySelector("svg");
      expect(svg).not.toBeNull();
      expect(svg?.getAttribute("data-icon")).toBe(name);
      unmount();
    }
  });

  it("is decorative by default (aria-hidden, role=presentation)", () => {
    const { container } = render(<Icon name="search" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("role")).toBe("presentation");
    expect(svg?.querySelector("title")).toBeNull();
  });

  it("renders <title> and role=img when title prop is provided", () => {
    const { container } = render(<Icon name="search" title="Search" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("role")).toBe("img");
    expect(svg?.getAttribute("aria-label")).toBe("Search");
    expect(svg?.querySelector("title")?.textContent).toBe("Search");
  });

  it("respects the `size` prop on width and height", () => {
    const { container } = render(<Icon name="star" size={48} />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("width")).toBe("48");
    expect(svg?.getAttribute("height")).toBe("48");
  });

  it("defaults size to 24 when not specified", () => {
    const { container } = render(<Icon name="star" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("width")).toBe("24");
    expect(svg?.getAttribute("height")).toBe("24");
  });

  it("returns null for an unknown icon name", () => {
    // Cast to bypass the union type — exercising the runtime guard.
    const { container } = render(
      <Icon name={"does-not-exist" as unknown as never} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("inherits color via currentColor (no hard-coded fill/stroke colors)", () => {
    const { container } = render(<Icon name="star" />);
    const colored = container.querySelectorAll(
      '[stroke]:not([stroke="currentColor"]):not([stroke="none"]), [fill]:not([fill="currentColor"]):not([fill="none"])'
    );
    expect(colored.length).toBe(0);
  });
});
