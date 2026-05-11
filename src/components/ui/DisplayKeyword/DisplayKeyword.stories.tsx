import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { DisplayKeyword } from "./DisplayKeyword";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/?node-id=2128-778";

const meta = {
  title: "UI/DisplayKeyword",
  component: DisplayKeyword,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    label: "인기 검색어",
    rank: 4,
    keyword: "LE SSERAFIM (르세라핌)",
    trend: { direction: "up", delta: 8 },
  },
  argTypes: {
    label: { control: "text" },
    rank: { control: "number" },
    keyword: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "240px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DisplayKeyword>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Variants                                                            */
/* ------------------------------------------------------------------ */

/** Default — matches the Figma source (rank 4, "LE SSERAFIM", up 8). */
export const Default: Story = {};

/** Rank rose — green up triangle, red delta number. */
export const TrendingUp: Story = {
  args: {
    rank: 1,
    keyword: "aespa",
    trend: { direction: "up", delta: 3 },
  },
};

/** Rank fell — red down triangle, blue delta number. */
export const TrendingDown: Story = {
  args: {
    rank: 7,
    keyword: "NewJeans",
    trend: { direction: "down", delta: 2 },
  },
};

/** No change — neutral grey dash. */
export const Unchanged: Story = {
  args: {
    rank: 5,
    keyword: "IVE (아이브)",
    trend: { direction: "same" },
  },
};

/** Brand-new entry — no rank delta indicator. */
export const NewEntry: Story = {
  args: {
    rank: 9,
    keyword: "RIIZE (라이즈)",
    trend: { direction: "new" },
  },
};

/** Without rank — keyword-only teaser. */
export const WithoutRank: Story = {
  args: {
    rank: undefined,
    keyword: "차트 1위 노래",
    trend: undefined,
  },
};

/* ------------------------------------------------------------------ */
/* Interaction                                                         */
/* ------------------------------------------------------------------ */

/**
 * Verifies the structural label, rank, and keyword text content.
 */
export const RendersExpectedContent: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("section label is visible", async () => {
      expect(canvas.getByText("인기 검색어")).toBeInTheDocument();
    });

    await step("keyword is visible", async () => {
      expect(canvas.getByText("LE SSERAFIM (르세라핌)")).toBeInTheDocument();
    });

    await step("rank is visible", async () => {
      expect(canvas.getByText("4")).toBeInTheDocument();
    });
  },
};
