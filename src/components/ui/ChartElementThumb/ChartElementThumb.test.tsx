import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ChartElementThumb } from "./ChartElementThumb";

describe("ChartElementThumb", () => {
  it("renders a 48x48 placeholder by default", () => {
    const { container } = render(<ChartElementThumb />);
    const root = container.querySelector("[data-chart-thumb]") as HTMLElement;
    expect(root).not.toBeNull();
    expect(root.style.width).toBe("48px");
    expect(root.style.height).toBe("48px");
    expect(root.querySelector("img")).toBeNull();
    expect(root.querySelector("[data-chart-thumb-placeholder]")).not.toBeNull();
  });

  it("renders an <img> when `src` is provided", () => {
    const { container } = render(
      <ChartElementThumb src="cover.png" alt="Album" />
    );
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img?.getAttribute("src")).toBe("cover.png");
    expect(img?.getAttribute("alt")).toBe("Album");
  });

  it("respects the `size` prop", () => {
    const { container } = render(<ChartElementThumb size={96} />);
    const root = container.querySelector("[data-chart-thumb]") as HTMLElement;
    expect(root.style.width).toBe("96px");
    expect(root.style.height).toBe("96px");
  });

  it("does not render the placeholder span when `src` is set", () => {
    const { container } = render(
      <ChartElementThumb src="cover.png" alt="Album" />
    );
    expect(
      container.querySelector("[data-chart-thumb-placeholder]")
    ).toBeNull();
  });
});
