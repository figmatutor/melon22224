import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { SlideDot, Slider } from "./Slider";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2083-5752";

const meta = {
  title: "UI/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    activeIndex: 0,
    count: 5,
    showPauseIndicator: true,
  },
  argTypes: {
    activeIndex: {
      control: { type: "number", min: 0, max: 10, step: 1 },
    },
    count: {
      control: { type: "number", min: 1, max: 12, step: 1 },
    },
    showPauseIndicator: {
      control: "boolean",
    },
    dotSize: {
      control: { type: "number", min: 6, max: 24, step: 1 },
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Variants — `active` 1..4 in Figma → activeIndex 0..3              */
/* ------------------------------------------------------------------ */

export const Active1: Story = {
  args: { activeIndex: 0 },
};

export const Active2: Story = {
  args: { activeIndex: 1 },
};

export const Active3: Story = {
  args: { activeIndex: 2 },
};

export const Active4: Story = {
  args: { activeIndex: 3 },
};

/* ------------------------------------------------------------------ */
/* Configurations                                                     */
/* ------------------------------------------------------------------ */

export const WithoutPauseIndicator: Story = {
  args: {
    activeIndex: 1,
    showPauseIndicator: false,
  },
};

export const SevenDots: Story = {
  args: {
    activeIndex: 3,
    count: 7,
  },
};

export const LargeDots: Story = {
  args: {
    activeIndex: 1,
    dotSize: 16,
  },
};

/* ------------------------------------------------------------------ */
/* SlideDot — individual states                                       */
/* ------------------------------------------------------------------ */

export const DotStates: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      data-testid="dot-states"
      style={{
        display: "flex",
        gap: "var(--spacing-lg)",
        alignItems: "flex-end",
      }}
    >
      {(["default", "focused", "paused"] as const).map((state) => (
        <div
          key={state}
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
          <SlideDot state={state} />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--text-grey)",
            }}
          >
            {state}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const wrapper = await canvas.findByTestId("dot-states");
    // Each documented state should be present exactly once.
    await expect(
      wrapper.querySelectorAll('[data-slide-dot-state="default"]')
    ).toHaveLength(1);
    await expect(
      wrapper.querySelectorAll('[data-slide-dot-state="focused"]')
    ).toHaveLength(1);
    await expect(
      wrapper.querySelectorAll('[data-slide-dot-state="paused"]')
    ).toHaveLength(1);
  },
};

/* ------------------------------------------------------------------ */
/* Gallery — every Figma `active` variant side-by-side                */
/* ------------------------------------------------------------------ */

export const ActiveVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      data-testid="active-variants"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-sm)",
      }}
    >
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--spacing-md)",
          }}
        >
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--text-grey)",
              width: "var(--spacing-3xl)",
            }}
          >
            active={index + 1}
          </span>
          <Slider activeIndex={index} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const wrapper = await canvas.findByTestId("active-variants");

    // Each row must have exactly one focused dot, and the last dot must
    // be paused (default trailing-pause behavior).
    const rows = wrapper.querySelectorAll("[data-slider-active-index]");
    await expect(rows).toHaveLength(4);

    rows.forEach((row, rowIndex) => {
      const focused = row.querySelectorAll('[data-slide-dot-state="focused"]');
      expect(focused.length).toBe(1);

      const dots = row.querySelectorAll("[data-slide-dot-state]");
      // First focused dot lives at the same index as the row.
      expect(dots[rowIndex]?.getAttribute("data-slide-dot-state")).toBe(
        "focused"
      );
      // Last dot is the pause marker.
      expect(dots[dots.length - 1]?.getAttribute("data-slide-dot-state")).toBe(
        "paused"
      );
    });
  },
};
