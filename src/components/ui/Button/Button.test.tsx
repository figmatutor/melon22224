import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders the provided label", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: "Click me" })
    ).toBeInTheDocument();
  });

  it("defaults to type='button' so it does not submit forms", () => {
    render(<Button>Safe</Button>);
    const button = screen.getByRole("button", { name: "Safe" });
    expect(button).toHaveAttribute("type", "button");
  });

  it("fires onClick when clicked", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Hello</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Hello" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onClick when disabled", () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Disabled
      </Button>
    );
    fireEvent.click(screen.getByRole("button", { name: "Disabled" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders an svg when leadingIcon is provided", () => {
    render(<Button leadingIcon="nav-arrow-left">Back</Button>);
    const button = screen.getByRole("button", { name: "Back" });
    const svg = button.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("data-icon")).toBe("nav-arrow-left");
  });

  it("renders an svg when trailingIcon is provided", () => {
    render(<Button trailingIcon="nav-arrow-right">Next</Button>);
    const button = screen.getByRole("button", { name: "Next" });
    const svg = button.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("data-icon")).toBe("nav-arrow-right");
  });

  it("renders only the icon in iconOnly mode", () => {
    render(
      <Button iconOnly leadingIcon="arrow-up" aria-label="Scroll to top" />
    );
    const button = screen.getByRole("button", { name: "Scroll to top" });
    expect(button.querySelector("svg")).not.toBeNull();
    expect(button.textContent).toBe("");
  });

  it("exposes data attributes for variant and size", () => {
    render(
      <Button variant="outline" size="lg">
        Tagged
      </Button>
    );
    const button = screen.getByRole("button", { name: "Tagged" });
    expect(button.getAttribute("data-variant")).toBe("outline");
    expect(button.getAttribute("data-size")).toBe("lg");
  });

  it("reflects the disabled state via data-state", () => {
    render(<Button disabled>Off</Button>);
    const button = screen.getByRole("button", { name: "Off" });
    expect(button.getAttribute("data-state")).toBe("disabled");
    expect(button).toBeDisabled();
  });

  it("stretches to full width when fullWidth is true", () => {
    render(<Button fullWidth>Wide</Button>);
    const button = screen.getByRole("button", { name: "Wide" });
    expect(button.style.width).toBe("100%");
  });
});
