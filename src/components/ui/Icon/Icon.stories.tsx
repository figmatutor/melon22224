import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Icon } from "./Icon";
import { iconNames } from "./icons";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2111-5743";

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    name: "search",
    size: 24,
  },
  argTypes: {
    name: {
      control: "select",
      options: iconNames,
    },
    size: {
      control: { type: "number", min: 12, max: 96, step: 2 },
    },
    title: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div style={{ color: "var(--icon-grey)", display: "inline-flex" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Gallery                                                            */
/* ------------------------------------------------------------------ */

export const Gallery: Story = {
  parameters: {
    layout: "padded",
  },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
        gap: "var(--spacing-md)",
        color: "var(--icon-grey)",
      }}
      data-testid="icon-gallery"
    >
      {iconNames.map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
            padding: "var(--spacing-sm)",
            border: "1px solid var(--border-divider)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <Icon name={name} title={name} />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--text-grey)",
            }}
          >
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const gallery = await canvas.findByTestId("icon-gallery");
    // Every registered icon should render an <svg>.
    const svgs = gallery.querySelectorAll("svg");
    await expect(svgs.length).toBe(iconNames.length);
    // First icon should expose its accessible name via <title>.
    await expect(canvas.getByLabelText(iconNames[0]!)).toBeInTheDocument();
  },
};

/* ------------------------------------------------------------------ */
/* Individual icons                                                   */
/* ------------------------------------------------------------------ */

export const NavArrowLeft: Story = { args: { name: "nav-arrow-left" } };
export const NavArrowRight: Story = { args: { name: "nav-arrow-right" } };
export const Shuffle: Story = { args: { name: "shuffle" } };
export const Ticket: Story = { args: { name: "ticket" } };
export const Star: Story = { args: { name: "star" } };
export const Search: Story = { args: { name: "search" } };
export const ArrowUp: Story = { args: { name: "arrow-up" } };

/* ------------------------------------------------------------------ */
/* Variants                                                           */
/* ------------------------------------------------------------------ */

export const Sizes: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "var(--spacing-lg)",
        color: "var(--icon-grey)",
      }}
    >
      {[16, 20, 24, 32, 48].map((size) => (
        <div
          key={size}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <Icon name="star" size={size} />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--text-grey)",
            }}
          >
            {size}px
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const samples: { token: string; var: string }[] = [
      { token: "icon-black", var: "var(--icon-black)" },
      { token: "icon-grey", var: "var(--icon-grey)" },
      { token: "icon-light-grey", var: "var(--icon-light-grey)" },
      { token: "icon-disabled", var: "var(--icon-disabled)" },
      { token: "icon-accent", var: "var(--icon-accent)" },
      { token: "icon-secondary", var: "var(--icon-secondary)" },
      { token: "icon-info", var: "var(--icon-info)" },
      { token: "icon-warning", var: "var(--icon-warning)" },
      { token: "icon-error", var: "var(--icon-error)" },
    ];
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: "var(--spacing-md)",
        }}
      >
        {samples.map((s) => (
          <div
            key={s.token}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--spacing-xs)",
              padding: "var(--spacing-sm)",
              border: "1px solid var(--border-divider)",
              borderRadius: "var(--radius-sm)",
              color: s.var,
            }}
          >
            <Icon name="star" />
            <span
              style={{
                fontSize: "var(--font-size-12)",
                color: "var(--text-grey)",
              }}
            >
              {s.token}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

export const WithTitle: Story = {
  args: {
    name: "search",
    title: "Search",
  },
};
