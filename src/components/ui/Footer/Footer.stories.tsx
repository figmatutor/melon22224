import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Footer, type FooterLink, type FamilySite } from "./Footer";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2083-5750";

const meta = {
  title: "UI/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "compact"],
    },
    hideLogo: { control: "boolean" },
    copyright: { control: "text" },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ---------------------------------------------------------------- */
/* Variants                                                          */
/* ---------------------------------------------------------------- */

/**
 * Default — the full melon-style footer, including brand wordmark, policy
 * links, company info, copyright, and family sites.
 */
export const Default: Story = {
  args: {
    variant: "default",
  },
};

/**
 * Compact — a single condensed row used under modals / sub flows.
 * Family sites and company info are intentionally hidden.
 */
export const Compact: Story = {
  args: {
    variant: "compact",
  },
};

/* ---------------------------------------------------------------- */
/* Content overrides                                                 */
/* ---------------------------------------------------------------- */

const CUSTOM_LINKS: FooterLink[] = [
  { label: "회사소개", href: "/about" },
  { label: "이용약관", href: "/terms" },
  { label: "개인정보처리방침", href: "/privacy", emphasised: true },
  { label: "고객센터", href: "/help" },
];

/** Custom policy-link list — useful for white-labelled pages. */
export const WithCustomLinks: Story = {
  args: {
    variant: "default",
    links: CUSTOM_LINKS,
  },
};

const CUSTOM_FAMILY_SITES: FamilySite[] = [
  { label: "Melon Ticket", href: "https://ticket.melon.com" },
  { label: "Melon Magazine", href: "https://magazine.melon.com" },
];

/** Default footer with overridden family-sites list. */
export const WithCustomFamilySites: Story = {
  args: {
    variant: "default",
    familySites: CUSTOM_FAMILY_SITES,
  },
};

/**
 * Brand wordmark hidden — for embedding inside a section that already
 * carries the melon mark above the footer.
 */
export const HiddenLogo: Story = {
  args: {
    variant: "default",
    hideLogo: true,
  },
};

/**
 * Compact variant with a custom copyright string — typical for sub-brand
 * landing pages.
 */
export const MinimalCopyright: Story = {
  args: {
    variant: "compact",
    copyright: "© 2026 Melon",
    links: [
      { label: "이용약관", href: "/terms" },
      { label: "개인정보처리방침", href: "/privacy", emphasised: true },
    ],
  },
};

/**
 * Full example with every prop set — used as a visual smoke test.
 */
export const FullExample: Story = {
  args: {
    variant: "default",
    links: CUSTOM_LINKS,
    familySites: CUSTOM_FAMILY_SITES,
    copyright: "Copyright © Kakao Entertainment Corp. All rights reserved.",
    companyInfo: [
      { label: "대표", value: "(주)카카오엔터테인먼트" },
      { label: "사업자등록번호", value: "120-81-47521" },
      { label: "통신판매업신고", value: "2021-성남분당C-0093" },
    ],
  },
};

/* ---------------------------------------------------------------- */
/* Interaction                                                       */
/* ---------------------------------------------------------------- */

/**
 * Interactive — verifies that the rendered footer is reachable via the
 * `contentinfo` landmark and that the emphasised privacy link is bold.
 */
export const Interactive: Story = {
  args: {
    variant: "default",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("renders the contentinfo landmark", async () => {
      const footer = canvas.getByRole("contentinfo");
      await expect(footer).toBeInTheDocument();
    });

    await step("the privacy link is emphasised", async () => {
      const privacy = canvas.getByRole("link", {
        name: "개인정보처리방침",
      });
      await expect(privacy).toBeInTheDocument();
      // Bold weight is applied via inline style — just confirm the rule.
      await expect(privacy).toHaveStyle({ fontWeight: "700" });
    });

    await step("policy link is keyboard-focusable", async () => {
      const terms = canvas.getByRole("link", { name: "이용약관" });
      await userEvent.tab();
      // After at least one tab the document focus should land on a link.
      await expect(document.activeElement?.tagName).toBe("A");
      await expect(terms).toBeInTheDocument();
    });
  },
};
