import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ChartElementRank } from "./ChartElementRank";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/?node-id=50-13516";

const meta = {
  title: "UI/ChartElementRank",
  component: ChartElementRank,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    rank: 1,
    song: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
    change: 0,
  },
  argTypes: {
    styleVariant: {
      control: "inline-radio",
      options: ["white", "grey"],
    },
    state: {
      control: "inline-radio",
      options: ["default", "active"],
    },
    change: { control: { type: "number", min: -10, max: 10, step: 1 } },
  },
} satisfies Meta<typeof ChartElementRank>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Single variants — all 4 documented combinations                    */
/* ------------------------------------------------------------------ */

export const WhiteDefault: Story = {
  args: { styleVariant: "white", state: "default" },
};

export const GreyDefault: Story = {
  args: { styleVariant: "grey", state: "default", rank: 2 },
};

export const WhiteActive: Story = {
  args: { styleVariant: "white", state: "active" },
};

export const GreyActive: Story = {
  args: { styleVariant: "grey", state: "active", rank: 2 },
};

/* ------------------------------------------------------------------ */
/* Change indicators                                                   */
/* ------------------------------------------------------------------ */

export const ChangeUp: Story = {
  args: { change: 3 },
};

export const ChangeDown: Story = {
  args: { change: -2 },
};

export const ChangeNew: Story = {
  args: { change: 0 },
};

/* ------------------------------------------------------------------ */
/* Matrix — every (style × state) combination                         */
/* ------------------------------------------------------------------ */

export const Matrix: Story = {
  render: () => (
    <div
      data-testid="rank-matrix"
      style={{
        display: "flex",
        flexDirection: "column",
        width: "278px",
        border: "1px solid var(--border-default)",
      }}
    >
      <ChartElementRank
        rank={1}
        song="기쁨, 슬픔, 아름다운 마음"
        artist="AKMU (악뮤)"
        styleVariant="white"
        state="active"
        change={2}
      />
      <ChartElementRank
        rank={2}
        song="기쁨, 슬픔, 아름다운 마음"
        artist="AKMU (악뮤)"
        styleVariant="grey"
        state="default"
        change={-1}
      />
      <ChartElementRank
        rank={3}
        song="기쁨, 슬픔, 아름다운 마음"
        artist="AKMU (악뮤)"
        styleVariant="white"
        state="default"
        change={0}
      />
      <ChartElementRank
        rank={4}
        song="기쁨, 슬픔, 아름다운 마음"
        artist="AKMU (악뮤)"
        styleVariant="grey"
        state="active"
        change={5}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const matrix = await canvas.findByTestId("rank-matrix");
    const rows = matrix.querySelectorAll("[data-chart-rank]");
    expect(rows.length).toBe(4);

    // Two active rows must include a thumbnail; two default rows must not.
    const active = matrix.querySelectorAll('[data-chart-rank-state="active"]');
    expect(active.length).toBe(2);
    active.forEach((row) => {
      expect(row.querySelector("[data-chart-thumb]")).not.toBeNull();
    });

    const def = matrix.querySelectorAll('[data-chart-rank-state="default"]');
    expect(def.length).toBe(2);
    def.forEach((row) => {
      expect(row.querySelector("[data-chart-thumb]")).toBeNull();
    });
  },
};
