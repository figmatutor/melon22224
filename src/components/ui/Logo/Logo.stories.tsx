import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2001-8153";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    size: "md",
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },
    title: { control: "text" },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Default                                                            */
/* ------------------------------------------------------------------ */

export const Default: Story = {
  args: { size: "md" },
};

/* ------------------------------------------------------------------ */
/* Variants — size                                                    */
/* ------------------------------------------------------------------ */

export const Small: Story = { args: { size: "sm" } };
export const Medium: Story = { args: { size: "md" } };
export const Large: Story = { args: { size: "lg" } };

export const Sizes: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "var(--spacing-xl)",
      }}
      data-testid="logo-sizes"
    >
      {(["sm", "md", "lg"] as const).map((s) => (
        <div
          key={s}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <Logo size={s} />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--text-grey)",
            }}
          >
            {s}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const wrapper = await canvas.findByTestId("logo-sizes");
    const imgs = wrapper.querySelectorAll('img[data-logo="melon"]');
    // sm + md + lg = 3 logos rendered.
    await expect(imgs.length).toBe(3);
    // Each preset maps to a distinct height attribute.
    const heights = Array.from(imgs).map((el) => el.getAttribute("height"));
    await expect(heights).toEqual(["24", "36", "48"]);
  },
};

/* ------------------------------------------------------------------ */
/* Accessibility                                                      */
/* ------------------------------------------------------------------ */

export const WithLabel: Story = {
  args: {
    size: "md",
    title: "Melon home",
  },
};

/* ------------------------------------------------------------------ */
/* Usage examples                                                     */
/* ------------------------------------------------------------------ */

export const AsHeaderLink: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-md) var(--spacing-xl)",
        borderBottom: "1px solid var(--border-divider)",
        background: "var(--surface-white)",
      }}
    >
      <a
        href="/"
        aria-label="Melon home"
        style={{
          display: "inline-flex",
          alignItems: "center",
          textDecoration: "none",
        }}
      >
        <Logo size="md" />
      </a>
      <nav
        style={{
          display: "flex",
          gap: "var(--spacing-md)",
          color: "var(--text-grey)",
          fontSize: "var(--font-size-13)",
        }}
      >
        <span>Music</span>
        <span>Charts</span>
        <span>News</span>
      </nav>
    </header>
  ),
};

export const OnLightBackground: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        background: "var(--surface-light-grey)",
        padding: "var(--spacing-2xl)",
        borderRadius: "var(--radius-lg)",
      }}
    >
      <Logo size="lg" />
    </div>
  ),
};
