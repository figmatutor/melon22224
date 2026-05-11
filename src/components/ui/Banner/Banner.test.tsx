import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Banner } from "./Banner";

describe("Banner", () => {
  it("renders as a region landmark by default", () => {
    render(<Banner data-testid="b" title="Hello" />);
    const el = screen.getByRole("region");
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("data-component", "banner");
  });

  it("defaults to vertical orientation", () => {
    render(<Banner title="x" />);
    expect(screen.getByRole("region")).toHaveAttribute(
      "data-orientation",
      "vertical"
    );
  });

  it("renders horizontal orientation when requested", () => {
    render(<Banner orientation="horizontal" />);
    expect(screen.getByRole("region")).toHaveAttribute(
      "data-orientation",
      "horizontal"
    );
  });

  it("renders eyebrow / title / description in vertical caption", () => {
    render(
      <Banner
        orientation="vertical"
        eyebrow="Melon Event"
        title="홍이삭"
        description="단독 콘서트"
      />
    );
    expect(screen.getByText("Melon Event")).toBeInTheDocument();
    expect(screen.getByText("홍이삭")).toBeInTheDocument();
    expect(screen.getByText("단독 콘서트")).toBeInTheDocument();
  });

  it("does not render a caption strip in horizontal orientation", () => {
    const { container } = render(
      <Banner orientation="horizontal" title="Should not show as caption" />
    );
    expect(
      container.querySelector('[data-part="caption"]')
    ).not.toBeInTheDocument();
  });

  it("renders an action node and forwards click events", async () => {
    const handleClick = vi.fn();
    render(
      <Banner
        orientation="vertical"
        title="x"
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
    render(<Banner imageSrc="/x.png" imageAlt="cover" />);
    expect(screen.getByAltText("cover")).toBeInTheDocument();
  });

  it("applies custom role override", () => {
    render(<Banner role="presentation" title="x" />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });
});
