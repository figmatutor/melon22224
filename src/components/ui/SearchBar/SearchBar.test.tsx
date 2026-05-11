/**
 * Vitest + jsdom is not yet configured in this project (see vite.config.ts —
 * no `test` block). The tests below mirror the contract used by the other
 * UI components (Slider, Icon, Stepper) and are written to run unchanged
 * once the test runner is enabled.
 */

import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("renders the default Korean placeholder from Figma", () => {
    const { getByPlaceholderText } = render(<SearchBar />);
    expect(
      getByPlaceholderText("지금 듣고 싶은 음악이 검색해주세요")
    ).not.toBeNull();
  });

  it("starts in the `default` state when value is empty", () => {
    const { container } = render(<SearchBar />);
    const form = container.querySelector('[data-component="searchbar"]');
    expect(form?.getAttribute("data-state")).toBe("default");
  });

  it("flips to the `complete` state when defaultValue is set", () => {
    const { container } = render(<SearchBar defaultValue="아이유" />);
    const form = container.querySelector('[data-component="searchbar"]');
    expect(form?.getAttribute("data-state")).toBe("complete");
  });

  it("flips to the `complete` state once the input value changes (uncontrolled)", () => {
    const { container } = render(<SearchBar />);
    const input = container.querySelector("input") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "재즈" } });
    const form = container.querySelector('[data-component="searchbar"]');
    expect(form?.getAttribute("data-state")).toBe("complete");
    expect(input.value).toBe("재즈");
  });

  it("calls `onChange` with the new string value (not the event)", () => {
    const onChange = vi.fn();
    const { container } = render(<SearchBar onChange={onChange} />);
    const input = container.querySelector("input") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "abc" } });
    expect(onChange).toHaveBeenCalledWith("abc");
  });

  it("treats the component as controlled when `value` is provided", () => {
    const onChange = vi.fn();
    const { container } = render(
      <SearchBar value="locked" onChange={onChange} />
    );
    const input = container.querySelector("input") as HTMLInputElement;
    expect(input.value).toBe("locked");
    /* In controlled mode the parent owns the state, so the displayed value
     * should not change without a parent re-render. */
    fireEvent.change(input, { target: { value: "next" } });
    expect(onChange).toHaveBeenCalledWith("next");
    expect(input.value).toBe("locked");
  });

  it("fires `onSubmit` with the current value when the form is submitted (Enter key)", () => {
    const onSubmit = vi.fn();
    const { container } = render(
      <SearchBar defaultValue="재즈" onSubmit={onSubmit} />
    );
    const form = container.querySelector("form") as HTMLFormElement;
    fireEvent.submit(form);
    expect(onSubmit).toHaveBeenCalledWith("재즈");
  });

  it("submits when the search icon button is clicked", () => {
    const onSubmit = vi.fn();
    const { container } = render(
      <SearchBar defaultValue="hello" onSubmit={onSubmit} />
    );
    const button = container.querySelector(
      '[data-searchbar-button="search"]'
    ) as HTMLButtonElement;
    fireEvent.click(button);
    expect(onSubmit).toHaveBeenCalledWith("hello");
  });

  it("prefers `onSearchClick` over `onSubmit` for icon clicks when both are set", () => {
    const onSubmit = vi.fn();
    const onSearchClick = vi.fn();
    const { container } = render(
      <SearchBar
        defaultValue="x"
        onSubmit={onSubmit}
        onSearchClick={onSearchClick}
      />
    );
    const button = container.querySelector(
      '[data-searchbar-button="search"]'
    ) as HTMLButtonElement;
    fireEvent.click(button);
    expect(onSearchClick).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("disables both the input and the search button when `disabled` is true", () => {
    const { container } = render(<SearchBar defaultValue="x" disabled />);
    const input = container.querySelector("input") as HTMLInputElement;
    const button = container.querySelector(
      '[data-searchbar-button="search"]'
    ) as HTMLButtonElement;
    expect(input.disabled).toBe(true);
    expect(button.disabled).toBe(true);
    expect(
      container
        .querySelector('[data-component="searchbar"]')
        ?.hasAttribute("data-disabled")
    ).toBe(true);
  });

  it("uses a custom search button label when provided", () => {
    const { container } = render(<SearchBar searchLabel="Search music" />);
    const button = container.querySelector(
      '[data-searchbar-button="search"]'
    ) as HTMLButtonElement;
    expect(button.getAttribute("aria-label")).toBe("Search music");
  });

  it("uses design tokens (no hard-coded hex colors) for its styled surfaces", () => {
    const { container } = render(<SearchBar />);
    const form = container.querySelector(
      '[data-component="searchbar"]'
    ) as HTMLElement;
    /* All inline styles should reference CSS custom properties or be
     * structural (px sizing, transparent, etc) — never raw hex/rgb. */
    const styleText = form.getAttribute("style") ?? "";
    expect(styleText.includes("#")).toBe(false);
    expect(styleText.toLowerCase().includes("rgb(")).toBe(false);
  });
});
