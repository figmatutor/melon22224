import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ChartList, type ChartListItem } from "./ChartList";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/?node-id=50-13516";

const SAMPLE_COVER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'>
       <rect width='48' height='48' fill='#9c6b3c'/>
       <text x='50%' y='54%' text-anchor='middle' font-family='Arial' font-size='10' fill='white'>ALBUM</text>
     </svg>`
  );

const SAMPLE_ITEMS: ChartListItem[] = Array.from({ length: 10 }, (_, i) => ({
  rank: i + 1,
  song: "기쁨, 슬픔, 아름다운 마음",
  artist: "AKMU (악뮤)",
  change: i === 0 ? 0 : i % 3 === 0 ? -1 : i % 2 === 0 ? 2 : 0,
  thumbSrc: i === 0 ? SAMPLE_COVER : undefined,
}));

const meta = {
  title: "UI/ChartList",
  component: ChartList,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
} satisfies Meta<typeof ChartList>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Default — 10 rows, mirrors the Figma "Chart list" frame            */
/* ------------------------------------------------------------------ */

export const Default: Story = {
  args: {
    items: SAMPLE_ITEMS,
  },
};

/* ------------------------------------------------------------------ */
/* Short list                                                          */
/* ------------------------------------------------------------------ */

export const ThreeRows: Story = {
  args: {
    items: SAMPLE_ITEMS.slice(0, 3),
  },
};

/* ------------------------------------------------------------------ */
/* Empty state                                                         */
/* ------------------------------------------------------------------ */

export const Empty: Story = {
  args: {
    items: [],
  },
};

export const EmptyCustomMessage: Story = {
  args: {
    items: [],
    emptyState: "검색 결과가 없습니다.",
  },
};

/* ------------------------------------------------------------------ */
/* Controlled tab — verifies tab + row interaction                    */
/* ------------------------------------------------------------------ */

export const Controlled: Story = {
  args: {
    items: SAMPLE_ITEMS.slice(0, 5),
    activeTab: "pop",
  },
  render: (args) => <ChartList {...args} data-testid="chart-list" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = await canvas.findByTestId("chart-list");

    // 5 rows rendered.
    const rows = list.querySelectorAll("[data-chart-rank]");
    expect(rows.length).toBe(5);

    // First row active, rest default.
    expect(rows[0].getAttribute("data-chart-rank-state")).toBe("active");
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i].getAttribute("data-chart-rank-state")).toBe("default");
    }

    // Style alternates white/grey starting with white.
    expect(rows[0].getAttribute("data-chart-rank-style")).toBe("white");
    expect(rows[1].getAttribute("data-chart-rank-style")).toBe("grey");
    expect(rows[2].getAttribute("data-chart-rank-style")).toBe("white");
    expect(rows[3].getAttribute("data-chart-rank-style")).toBe("grey");
    expect(rows[4].getAttribute("data-chart-rank-style")).toBe("white");

    // Active tab is "pop" (per controlled prop).
    const popTab = list.querySelector('[data-tab-id="pop"]');
    expect(popTab?.getAttribute("data-chart-tab-state")).toBe("focused");
  },
};
