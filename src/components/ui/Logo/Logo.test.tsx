/**
 * Vitest + jsdom is not yet configured in this project (see vite.config.ts —
 * no `test` block). The tests below are written to run unchanged once the
 * test runner is enabled. Until then they are kept here so the contract is
 * explicit and reviewable.
 */

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("renders an <img> with the melon logo asset", () => {
    const { container } = render(<Logo />);
    const img = container.querySelector('img[data-logo="melon"]');
    expect(img).not.toBeNull();
    // Vite resolves the import to a URL-like string.
    expect(img?.getAttribute("src")).toBeTruthy();
  });

  it("is decorative by default (aria-hidden, empty alt, role=presentation)", () => {
    const { container } = render(<Logo />);
    const img = container.querySelector("img");
    expect(img?.getAttribute("aria-hidden")).toBe("true");
    expect(img?.getAttribute("role")).toBe("presentation");
    expect(img?.getAttribute("alt")).toBe("");
  });

  it("becomes labelled when a title prop is provided", () => {
    const { container } = render(<Logo title="Melon home" />);
    const img = container.querySelector("img");
    expect(img?.getAttribute("role")).toBe("img");
    expect(img?.getAttribute("alt")).toBe("Melon home");
    expect(img?.getAttribute("aria-hidden")).toBeNull();
  });

  it.each([
    ["sm", "24"],
    ["md", "36"],
    ["lg", "48"],
  ] as const)("maps size=%s to height=%spx", (size, expectedHeight) => {
    const { container } = render(<Logo size={size} />);
    const img = container.querySelector("img");
    expect(img?.getAttribute("height")).toBe(expectedHeight);
    expect(img?.getAttribute("data-size")).toBe(size);
  });

  it("defaults size to md when not specified", () => {
    const { container } = render(<Logo />);
    const img = container.querySelector("img");
    expect(img?.getAttribute("height")).toBe("36");
    expect(img?.getAttribute("data-size")).toBe("md");
  });

  it("forwards className and extra attrs to the <img>", () => {
    const { container } = render(
      <Logo className="custom-logo" data-testid="my-logo" />
    );
    const img = container.querySelector("img");
    expect(img?.classList.contains("custom-logo")).toBe(true);
    expect(img?.getAttribute("data-testid")).toBe("my-logo");
  });

  it("preserves caller-supplied inline style alongside computed sizing", () => {
    const { container } = render(<Logo style={{ opacity: 0.5 }} />);
    const img = container.querySelector("img") as HTMLImageElement | null;
    // Computed width=auto + height from preset MUST stay applied.
    expect(img?.style.height).toBe("36px");
    expect(img?.style.width).toBe("auto");
    // Caller-supplied opacity is preserved.
    expect(img?.style.opacity).toBe("0.5");
  });
});
