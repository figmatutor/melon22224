import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { ChartElementTab, type ChartElementTabItem } from "./ChartElementTab";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/?node-id=50-13516";

const meta = {
  title: "UI/ChartElementTab",
  component: ChartElementTab,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
} satisfies Meta<typeof ChartElementTab>;

export default meta;
type Story = StoryObj<typeof meta>;

const ITEMS: ChartElementTabItem[] = [
  { id: "top100", label: "TOP 100" },
  { id: "pop", label: "POP" },
  { id: "artist", label: "아티스트", icon: "star" },
];

/* ------------------------------------------------------------------ */
/* Static variants — match the three Figma states                     */
/* ------------------------------------------------------------------ */

export const Top100Active: Story = {
  args: { items: ITEMS, active: "top100" },
};

export const PopActive: Story = {
  args: { items: ITEMS, active: "pop" },
};

export const ArtistActive: Story = {
  args: { items: ITEMS, active: "artist" },
};

/* ------------------------------------------------------------------ */
/* Interactive — verifies controlled selection                        */
/* ------------------------------------------------------------------ */

export const Interactive: Story = {
  render: function Render() {
    const [active, setActive] = useState("top100");
    return (
      <ChartElementTab
        data-testid="tablist"
        items={ITEMS}
        active={active}
        onChange={setActive}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = await canvas.findByTestId("tablist");
    expect(list.getAttribute("role")).toBe("tablist");

    const tabs = list.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(3);

    // Initially TOP 100 is active.
    const top100 = list.querySelector('[data-tab-id="top100"]');
    expect(top100?.getAttribute("data-chart-tab-state")).toBe("focused");

    // Click POP → it becomes focused, TOP 100 becomes default.
    const pop = list.querySelector(
      '[data-tab-id="pop"]'
    ) as HTMLButtonElement | null;
    expect(pop).not.toBeNull();
    if (pop) {
      await userEvent.click(pop);
      expect(pop.getAttribute("data-chart-tab-state")).toBe("focused");
      expect(top100?.getAttribute("data-chart-tab-state")).toBe("default");
    }
  },
};

/* ------------------------------------------------------------------ */
/* onChange callback                                                   */
/* ------------------------------------------------------------------ */

export const FiresOnChange: Story = {
  args: {
    items: ITEMS,
    active: "top100",
    onChange: fn(),
  },
  render: (args) => <ChartElementTab data-testid="tablist-cb" {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const list = await canvas.findByTestId("tablist-cb");
    const artist = list.querySelector(
      '[data-tab-id="artist"]'
    ) as HTMLButtonElement | null;
    if (artist) {
      await userEvent.click(artist);
      expect(args.onChange).toHaveBeenCalledWith("artist");
    }
  },
};
