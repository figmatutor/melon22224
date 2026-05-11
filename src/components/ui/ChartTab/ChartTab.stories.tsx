import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ChartTab, type ChartTabState } from "./ChartTab";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/?node-id=50-13516";

const meta = {
  title: "UI/ChartTab",
  component: ChartTab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    children: "Label",
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: [undefined, "default", "focused"],
    },
    selected: { control: "boolean" },
    icon: {
      control: "select",
      options: [undefined, "star"],
    },
  },
} satisfies Meta<typeof ChartTab>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Single-tab variants                                                */
/* ------------------------------------------------------------------ */

export const Default: Story = {
  args: { state: "default", children: "Label" },
};

export const Focused: Story = {
  args: { state: "focused", children: "Label" },
};

export const DefaultWithIcon: Story = {
  args: { state: "default", icon: "star", children: "아티스트" },
};

export const FocusedWithIcon: Story = {
  args: { state: "focused", icon: "star", children: "아티스트" },
};

/* ------------------------------------------------------------------ */
/* Matrix                                                              */
/* ------------------------------------------------------------------ */

const STATES: ChartTabState[] = ["default", "focused"];

export const Matrix: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      data-testid="matrix"
      style={{
        display: "grid",
        gridTemplateColumns: "auto auto",
        gap: "var(--spacing-md)",
        alignItems: "center",
      }}
    >
      {STATES.map((state) => (
        <div
          key={state}
          style={{
            display: "contents",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-family-sans)",
              fontSize: "var(--font-size-12)",
              color: "var(--text-grey)",
              textTransform: "capitalize",
            }}
          >
            {state}
          </span>
          <ChartTab state={state}>Label</ChartTab>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const matrix = await canvas.findByTestId("matrix");

    const tabs = matrix.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(STATES.length);

    for (const state of STATES) {
      const found = matrix.querySelectorAll(
        `[data-chart-tab-state="${state}"]`
      );
      expect(found.length).toBe(1);
    }

    // Focused tab must be aria-selected.
    const focused = matrix.querySelector('[data-chart-tab-state="focused"]');
    expect(focused?.getAttribute("aria-selected")).toBe("true");
  },
};
