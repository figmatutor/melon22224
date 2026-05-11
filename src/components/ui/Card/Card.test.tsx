import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Card } from "./Card";

describe("Card", () => {
  it("renders with the card data attribute", () => {
    render(<Card title="x" />);
    const el = screen.getByText("x").closest('[data-component="card"]');
    expect(el).toBeInTheDocument();
  });

  it("defaults to detailed / vertical", () => {
    const { container } = render(<Card title="x" />);
    const root = container.querySelector('[data-component="card"]');
    expect(root).toHaveAttribute("data-variant", "detailed");
    expect(root).toHaveAttribute("data-layout", "vertical");
  });

  it("renders detailed horizontal when requested", () => {
    const { container } = render(
      <Card variant="detailed" layout="horizontal" title="x" />
    );
    const root = container.querySelector('[data-component="card"]');
    expect(root).toHaveAttribute("data-layout", "horizontal");
  });

  it("renders the compact variant with bottom dim bar by default", () => {
    const { container } = render(<Card variant="compact" title="t" />);
    const root = container.querySelector('[data-component="card"]');
    expect(root).toHaveAttribute("data-variant", "compact");
    expect(
      container.querySelector('[data-part="dim-bar"]')
    ).toBeInTheDocument();
    expect(
      container.querySelector('[data-part="dim-full"]')
    ).not.toBeInTheDocument();
  });

  it("renders the play overlay on compact when showPlayOverlay is true", () => {
    const { container } = render(
      <Card variant="compact" title="t" showPlayOverlay />
    );
    expect(
      container.querySelector('[data-part="dim-full"]')
    ).toBeInTheDocument();
    expect(container.querySelector('[data-part="play"]')).toBeInTheDocument();
  });

  it("renders the title / subtitle / meta on detailed cards", () => {
    render(
      <Card variant="detailed" title="안녕" subtitle="한로로" meta="멜론TV" />
    );
    expect(screen.getByText("안녕")).toBeInTheDocument();
    expect(screen.getByText("한로로")).toBeInTheDocument();
    expect(screen.getByText("멜론TV")).toBeInTheDocument();
  });

  it("renders an action node and forwards click events", async () => {
    const handleClick = vi.fn();
    render(
      <Card
        variant="detailed"
        layout="horizontal"
        title="t"
        action={
          <button type="button" onClick={handleClick}>
            CTA
          </button>
        }
      />
    );
    await userEvent.click(screen.getByRole("button", { name: "CTA" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders the image with provided alt text", () => {
    render(<Card imageSrc="/x.png" imageAlt="cover" title="t" />);
    expect(screen.getByAltText("cover")).toBeInTheDocument();
  });

  it("acts as a link when onSelect + href are provided and fires on click", async () => {
    const onSelect = vi.fn();
    render(<Card title="t" href="/y" onSelect={onSelect} />);
    const link = screen.getByRole("link");
    await userEvent.click(link);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(link).toHaveAttribute("data-href", "/y");
  });

  it("fires onSelect on Enter and Space when interactive", async () => {
    const onSelect = vi.fn();
    render(<Card title="t" onSelect={onSelect} />);
    const card = screen.getByRole("button");
    card.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onSelect).toHaveBeenCalledTimes(2);
  });

  it("does not become focusable without onSelect", () => {
    const { container } = render(<Card title="t" />);
    const root = container.querySelector('[data-component="card"]');
    expect(root).not.toHaveAttribute("tabindex");
    expect(root).not.toHaveAttribute("role");
  });
});
