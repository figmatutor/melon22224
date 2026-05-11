import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { Footer } from "./Footer";

afterEach(() => {
  cleanup();
});

describe("Footer", () => {
  it("renders a contentinfo landmark", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("renders default policy links", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "이용약관" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "개인정보처리방침" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "고객센터" })).toBeInTheDocument();
  });

  it("renders the copyright string", () => {
    render(<Footer />);
    expect(
      screen.getByText(/Kakao Entertainment Corp\. All rights reserved\./i)
    ).toBeInTheDocument();
  });

  it("emphasises links flagged with `emphasised`", () => {
    render(<Footer />);
    const privacy = screen.getByRole("link", { name: "개인정보처리방침" });
    expect(privacy).toHaveStyle({ fontWeight: "700" });
  });

  it("hides family sites and company info in compact variant", () => {
    render(<Footer variant="compact" />);
    const footer = screen.getByRole("contentinfo");
    // No family-sites row.
    expect(
      within(footer).queryByRole("link", { name: "Kakao" })
    ).not.toBeInTheDocument();
    // No company-info "사업자등록번호" line.
    expect(
      within(footer).queryByText(/사업자등록번호/)
    ).not.toBeInTheDocument();
  });

  it("hides the logo when `hideLogo` is set", () => {
    const { container } = render(<Footer hideLogo />);
    const logo = container.querySelector('[data-logo="melon"]');
    expect(logo).toBeNull();
  });

  it("uses the supplied custom links and copyright", () => {
    render(
      <Footer
        copyright="© 2026 Acme"
        links={[
          { label: "Terms", href: "/terms" },
          { label: "Privacy", href: "/privacy", emphasised: true },
        ]}
      />
    );
    expect(screen.getByText("© 2026 Acme")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Terms" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy" })).toBeInTheDocument();
    // Default melon links should no longer appear.
    expect(
      screen.queryByRole("link", { name: "이용약관" })
    ).not.toBeInTheDocument();
  });

  it("opens external links in a new tab with safe rel", () => {
    render(
      <Footer
        links={[
          { label: "Status", href: "https://status.example", external: true },
        ]}
      />
    );
    const link = screen.getByRole("link", { name: "Status" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders trailing slot content", () => {
    render(
      <Footer
        trailing={<div data-testid="footer-trailing">trailing content</div>}
      />
    );
    expect(screen.getByTestId("footer-trailing")).toBeInTheDocument();
  });

  it("applies the variant via data attribute", () => {
    render(<Footer variant="compact" />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveAttribute("data-variant", "compact");
  });
});
