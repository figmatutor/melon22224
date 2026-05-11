/**
 * Vitest + jsdom is not yet configured in this project (see vite.config.ts —
 * no `test` block). The tests below are written to run unchanged once the
 * test runner is enabled, mirroring the contract documented in Icon.test.tsx.
 */

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { SlideDot, Slider } from "./Slider";

describe("SlideDot", () => {
  it("renders an SVG with a single circle for the default state", () => {
    const { container } = render(<SlideDot />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.querySelectorAll("circle").length).toBe(1);
    // Default state has no pause line.
    expect(svg?.querySelector("line")).toBeNull();
  });

  it("exposes its visual state via data-slide-dot-state", () => {
    const { container, rerender } = render(<SlideDot state="default" />);
    const root = () => container.firstElementChild!;
    expect(root().getAttribute("data-slide-dot-state")).toBe("default");

    rerender(<SlideDot state="focused" />);
    expect(root().getAttribute("data-slide-dot-state")).toBe("focused");

    rerender(<SlideDot state="paused" />);
    expect(root().getAttribute("data-slide-dot-state")).toBe("paused");
  });

  it("draws the pause indicator only when state is `paused`", () => {
    const { container, rerender } = render(<SlideDot state="default" />);
    expect(container.querySelector("line")).toBeNull();

    rerender(<SlideDot state="focused" />);
    expect(container.querySelector("line")).toBeNull();

    rerender(<SlideDot state="paused" />);
    expect(container.querySelector("line")).not.toBeNull();
  });

  it("respects the `size` prop on width and height", () => {
    const { container } = render(<SlideDot size={20} />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("width")).toBe("20");
    expect(svg?.getAttribute("height")).toBe("20");
  });

  it("uses design tokens (no hard-coded hex colors) for stroke/fill", () => {
    const { container } = render(<SlideDot state="paused" />);
    const colored = container.querySelectorAll("[stroke], [fill]");
    colored.forEach((el) => {
      const stroke = el.getAttribute("stroke") ?? "";
      const fill = el.getAttribute("fill") ?? "";
      // Allow tokens (`var(--…)`) and `none`, but reject anything that
      // looks like a literal hex/rgb value.
      expect(stroke.startsWith("#")).toBe(false);
      expect(fill.startsWith("#")).toBe(false);
      expect(stroke.startsWith("rgb")).toBe(false);
      expect(fill.startsWith("rgb")).toBe(false);
    });
  });
});

describe("Slider", () => {
  it("renders 5 dots by default", () => {
    const { container } = render(<Slider activeIndex={0} />);
    const dots = container.querySelectorAll("[data-slide-dot-state]");
    expect(dots.length).toBe(5);
  });

  it("renders the requested number of dots", () => {
    const { container } = render(<Slider activeIndex={0} count={8} />);
    const dots = container.querySelectorAll("[data-slide-dot-state]");
    expect(dots.length).toBe(8);
  });

  it("marks exactly one dot as focused — the one at activeIndex", () => {
    const { container } = render(<Slider activeIndex={2} count={5} />);
    const focused = container.querySelectorAll(
      '[data-slide-dot-state="focused"]'
    );
    expect(focused.length).toBe(1);

    const dots = container.querySelectorAll("[data-slide-dot-state]");
    expect(dots[2]?.getAttribute("data-slide-dot-state")).toBe("focused");
  });

  it("marks the last dot as `paused` by default (trailing pause indicator)", () => {
    const { container } = render(<Slider activeIndex={0} count={5} />);
    const dots = container.querySelectorAll("[data-slide-dot-state]");
    expect(dots[dots.length - 1]?.getAttribute("data-slide-dot-state")).toBe(
      "paused"
    );
  });

  it("does not paint a pause marker when showPauseIndicator is false", () => {
    const { container } = render(
      <Slider activeIndex={0} count={5} showPauseIndicator={false} />
    );
    const paused = container.querySelectorAll(
      '[data-slide-dot-state="paused"]'
    );
    expect(paused.length).toBe(0);
  });

  it("focused state takes precedence over the trailing pause marker", () => {
    // When activeIndex points at the last dot, that dot must be focused,
    // not paused — focus wins over the trailing-pause default.
    const { container } = render(<Slider activeIndex={4} count={5} />);
    const dots = container.querySelectorAll("[data-slide-dot-state]");
    expect(dots[4]?.getAttribute("data-slide-dot-state")).toBe("focused");
    expect(
      container.querySelectorAll('[data-slide-dot-state="paused"]').length
    ).toBe(0);
  });

  it("renders no focused dots when activeIndex is out of range", () => {
    const { container } = render(<Slider activeIndex={-1} count={5} />);
    const focused = container.querySelectorAll(
      '[data-slide-dot-state="focused"]'
    );
    expect(focused.length).toBe(0);
  });

  it("exposes role=group for assistive tech", () => {
    const { container } = render(
      <Slider activeIndex={0} aria-label="Slide pagination" />
    );
    const root = container.firstElementChild;
    expect(root?.getAttribute("role")).toBe("group");
    expect(root?.getAttribute("aria-label")).toBe("Slide pagination");
  });
});
