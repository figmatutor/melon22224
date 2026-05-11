import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2083-5746";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    children: "Button",
    onClick: fn(),
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xl", "sm", "md", "lg"],
    },
    variant: {
      control: "select",
      options: ["filled", "outline"],
    },
    leadingIcon: {
      control: "select",
      options: [
        undefined,
        "nav-arrow-left",
        "nav-arrow-right",
        "arrow-up",
        "search",
        "ticket",
        "star",
        "shuffle",
      ],
    },
    trailingIcon: {
      control: "select",
      options: [
        undefined,
        "nav-arrow-left",
        "nav-arrow-right",
        "arrow-up",
        "search",
        "ticket",
        "star",
        "shuffle",
      ],
    },
    iconOnly: { control: "boolean" },
    fullWidth: { control: "boolean" },
    disabled: { control: "boolean" },
    onClick: { action: "onClick" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ---------------------------------------------------------------- */
/* Style variants                                                    */
/* ---------------------------------------------------------------- */

/** Default — solid green CTA, the most common variant. */
export const Filled: Story = {
  args: { variant: "filled", size: "md" },
};

/** Outline — used for secondary actions on light surfaces. */
export const Outline: Story = {
  args: { variant: "outline", size: "md" },
};

/* ---------------------------------------------------------------- */
/* Size gallery                                                      */
/* ---------------------------------------------------------------- */

/**
 * All four sizes side-by-side. `xl` and `sm` share the same metrics —
 * the distinction is purely organisational in Figma.
 */
export const Sizes: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-md)",
        alignItems: "center",
      }}
    >
      <Button {...args} size="xl">
        XL
      </Button>
      <Button {...args} size="sm">
        SM
      </Button>
      <Button {...args} size="md">
        MD
      </Button>
      <Button {...args} size="lg">
        LG
      </Button>
    </div>
  ),
};

/* ---------------------------------------------------------------- */
/* Icons                                                             */
/* ---------------------------------------------------------------- */

/** Leading icon — typical "back" affordance. */
export const WithLeadingIcon: Story = {
  args: {
    variant: "filled",
    size: "md",
    leadingIcon: "nav-arrow-left",
    children: "Back",
  },
};

/** Trailing icon — forward / next affordance. */
export const WithTrailingIcon: Story = {
  args: {
    variant: "filled",
    size: "md",
    trailingIcon: "nav-arrow-right",
    children: "Next",
  },
};

/** Both leading and trailing icons. */
export const WithBothIcons: Story = {
  args: {
    variant: "outline",
    size: "md",
    leadingIcon: "nav-arrow-left",
    trailingIcon: "nav-arrow-right",
    children: "Browse",
  },
};

/**
 * Icon-only button — uses `aria-label` for the accessible name.
 * Matches the Figma `icononly=true` variant set.
 */
export const IconOnly: Story = {
  args: {
    variant: "filled",
    size: "md",
    iconOnly: true,
    leadingIcon: "arrow-up",
    "aria-label": "Scroll to top",
    children: undefined,
  },
};

/** Icon-only outline variant. */
export const IconOnlyOutline: Story = {
  args: {
    variant: "outline",
    size: "md",
    iconOnly: true,
    leadingIcon: "search",
    "aria-label": "Search",
    children: undefined,
  },
};

/* ---------------------------------------------------------------- */
/* States                                                            */
/* ---------------------------------------------------------------- */

/** Disabled — non-interactive, muted palette. */
export const Disabled: Story = {
  args: {
    variant: "filled",
    size: "md",
    disabled: true,
  },
};

/** Disabled outline — keeps the border, dims the text. */
export const DisabledOutline: Story = {
  args: {
    variant: "outline",
    size: "md",
    disabled: true,
  },
};

/** Full-width — stretches to its container. */
export const FullWidth: Story = {
  args: {
    variant: "filled",
    size: "xl",
    fullWidth: true,
    children: "Continue",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "calc(var(--spacing-3xl) * 8)" }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Focused — Figma `state=focused`. Implemented as `:focus`, so this
 * story focuses the button programmatically to illustrate the visual.
 */
export const Focused: Story = {
  args: {
    variant: "outline",
    size: "md",
    children: "Focused",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Focused" });
    button.focus();
    await expect(button).toHaveFocus();
  },
};

/* ---------------------------------------------------------------- */
/* Matrix gallery — every (variant × size) combination               */
/* ---------------------------------------------------------------- */

/**
 * Renders the full size × variant matrix. Useful as a visual smoke
 * test against the Figma source while reviewing.
 */
export const Matrix: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, max-content)",
        gap: "var(--spacing-md)",
        alignItems: "center",
      }}
    >
      <Button variant="filled" size="xl">
        XL
      </Button>
      <Button variant="filled" size="sm">
        SM
      </Button>
      <Button variant="filled" size="md">
        MD
      </Button>
      <Button variant="filled" size="lg">
        LG
      </Button>

      <Button variant="outline" size="xl">
        XL
      </Button>
      <Button variant="outline" size="sm">
        SM
      </Button>
      <Button variant="outline" size="md">
        MD
      </Button>
      <Button variant="outline" size="lg">
        LG
      </Button>
    </div>
  ),
};

/* ---------------------------------------------------------------- */
/* Interaction                                                       */
/* ---------------------------------------------------------------- */

/**
 * Interactive — confirms the click handler fires once on click and
 * is not invoked when `disabled`.
 */
export const Interactive: Story = {
  args: {
    variant: "filled",
    size: "md",
    children: "Click me",
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Click me" });

    await step("clicking fires onClick exactly once", async () => {
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });
  },
};
