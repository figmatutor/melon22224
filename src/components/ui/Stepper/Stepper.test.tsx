import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Stepper } from "./Stepper";

describe("Stepper", () => {
  it("renders both prev and next buttons with default Korean labels", () => {
    render(<Stepper />);
    expect(screen.getByRole("button", { name: "이전" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "다음" })).toBeInTheDocument();
  });

  it("uses provided custom aria labels", () => {
    render(<Stepper prevLabel="Previous" nextLabel="Next" />);
    expect(
      screen.getByRole("button", { name: "Previous" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeInTheDocument();
  });

  it("invokes onPrev when the prev button is clicked", async () => {
    const user = userEvent.setup();
    const onPrev = vi.fn();
    render(<Stepper onPrev={onPrev} />);

    await user.click(screen.getByRole("button", { name: "이전" }));
    expect(onPrev).toHaveBeenCalledTimes(1);
  });

  it("invokes onNext when the next button is clicked", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<Stepper onNext={onNext} />);

    await user.click(screen.getByRole("button", { name: "다음" }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("does not fire onPrev when disabledPrev is true", async () => {
    const user = userEvent.setup();
    const onPrev = vi.fn();
    render(<Stepper disabledPrev onPrev={onPrev} />);

    const prev = screen.getByRole("button", { name: "이전" });
    expect(prev).toBeDisabled();
    await user.click(prev);
    expect(onPrev).not.toHaveBeenCalled();
  });

  it("does not fire onNext when disabledNext is true", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<Stepper disabledNext onNext={onNext} />);

    const next = screen.getByRole("button", { name: "다음" });
    expect(next).toBeDisabled();
    await user.click(next);
    expect(onNext).not.toHaveBeenCalled();
  });

  it("exposes a labelled group for assistive tech", () => {
    render(<Stepper />);
    expect(screen.getByRole("group", { name: "Stepper" })).toBeInTheDocument();
  });

  it("forwards className to the wrapping element", () => {
    const { container } = render(<Stepper className="my-stepper" />);
    expect(container.firstChild).toHaveClass("my-stepper");
  });
});
