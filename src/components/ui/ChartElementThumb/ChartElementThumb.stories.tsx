import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ChartElementThumb } from "./ChartElementThumb";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/?node-id=50-13516";

const meta = {
  title: "UI/ChartElementThumb",
  component: ChartElementThumb,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    size: { control: { type: "number", min: 24, max: 96, step: 4 } },
  },
} satisfies Meta<typeof ChartElementThumb>;

export default meta;
type Story = StoryObj<typeof meta>;

/* A tiny inline data-URI so stories work offline (no external CDN). */
const SAMPLE_COVER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'>
       <rect width='48' height='48' fill='#9c6b3c'/>
       <text x='50%' y='54%' text-anchor='middle' font-family='Arial' font-size='10' fill='white'>ALBUM</text>
     </svg>`
  );

export const Placeholder: Story = {
  args: {},
};

export const WithImage: Story = {
  args: { src: SAMPLE_COVER, alt: "Album cover" },
};

export const Large: Story = {
  args: { src: SAMPLE_COVER, alt: "Album cover", size: 96 },
};

/* ------------------------------------------------------------------ */
/* play function — verifies size + placeholder fallback               */
/* ------------------------------------------------------------------ */

export const PlayCheck: Story = {
  render: () => <ChartElementThumb data-testid="thumb-play" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const thumb = await canvas.findByTestId("thumb-play");

    // Placeholder rendered (no `src` provided).
    const placeholder = thumb.querySelector("[data-chart-thumb-placeholder]");
    expect(placeholder).not.toBeNull();

    // Default size = 48px.
    expect((thumb as HTMLElement).style.width).toBe("48px");
    expect((thumb as HTMLElement).style.height).toBe("48px");
  },
};
