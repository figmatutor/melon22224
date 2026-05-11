import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";
import { Button } from "../Button";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=50-12357";

// Inline SVG placeholders so stories render deterministically without
// relying on Figma's temporary asset URLs (which expire after 7 days).
const PLACEHOLDER_SQUARE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 156 156'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
      "<stop offset='0%' stop-color='%23505050'/>" +
      "<stop offset='100%' stop-color='%231a1a1a'/></linearGradient></defs>" +
      "<rect width='156' height='156' fill='url(%23g)'/></svg>"
  );

const PLACEHOLDER_LANDSCAPE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 223 148'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
      "<stop offset='0%' stop-color='%23999999'/>" +
      "<stop offset='100%' stop-color='%23333333'/></linearGradient></defs>" +
      "<rect width='223' height='148' fill='url(%23g)'/></svg>"
  );

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    variant: {
      control: { type: "inline-radio" },
      options: ["compact", "detailed"],
    },
    layout: {
      control: { type: "inline-radio" },
      options: ["vertical", "horizontal"],
    },
  },
  args: {
    imageSrc: PLACEHOLDER_LANDSCAPE,
    imageAlt: "",
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Detailed / vertical — default Figma `DetailedCard` (50:12502):
 * landscape thumbnail with bold title, grey subtitle and a green
 * meta tag underneath.
 */
export const DetailedVertical: Story = {
  args: {
    variant: "detailed",
    layout: "vertical",
    title: "안녕",
    subtitle: "한로로",
    meta: "멜론TV",
  },
};

/**
 * Detailed / horizontal — Figma node 2116:3450. Image on the left,
 * stacked text in the middle, meta tag pinned to the right edge.
 */
export const DetailedHorizontal: Story = {
  args: {
    variant: "detailed",
    layout: "horizontal",
    title: "안녕",
    subtitle: "한로로",
    meta: "멜론TV",
  },
};

/**
 * Detailed / vertical without a meta tag — useful for plain
 * thumbnail+caption tiles where the green label would be noise.
 */
export const DetailedVerticalNoMeta: Story = {
  args: {
    variant: "detailed",
    layout: "vertical",
    title: "안녕",
    subtitle: "한로로",
  },
};

/**
 * Detailed / horizontal that hosts a CTA in the action slot.
 * Reuses the existing Button component (no internal button rendering).
 */
export const DetailedHorizontalWithAction: Story = {
  args: {
    variant: "detailed",
    layout: "horizontal",
    title: "안녕",
    subtitle: "한로로",
    action: (
      <Button size="sm" variant="filled">
        재생
      </Button>
    ),
  },
};

/**
 * Compact — Figma `CompactCard` `hover` state (50:12503): the dim
 * caption sits as a 30px bar at the bottom and surfaces the title.
 */
export const Compact: Story = {
  args: {
    variant: "compact",
    imageSrc: PLACEHOLDER_SQUARE,
    title: "Title",
  },
};

/**
 * Compact with both lines of caption. Mirrors the second tile in the
 * Figma board where the card shows "Title" and "Various Artists".
 */
export const CompactWithSubtitle: Story = {
  args: {
    variant: "compact",
    imageSrc: PLACEHOLDER_SQUARE,
    title: "Title",
    subtitle: "Various Artists",
  },
};

/**
 * Compact with the play overlay — Figma `default` state of
 * `CompactCard` (2123:2339): full-cover dim with the centered
 * caption and a circular play badge in the bottom-right.
 */
export const CompactWithPlayOverlay: Story = {
  args: {
    variant: "compact",
    imageSrc: PLACEHOLDER_SQUARE,
    title: "Title",
    subtitle: "Various Artists",
    showPlayOverlay: true,
  },
};

/**
 * Interactive card — wires `onSelect` so the whole card responds to
 * clicks and Enter / Space, and exposes a link role to assistive tech.
 */
export const Interactive: Story = {
  args: {
    variant: "detailed",
    layout: "vertical",
    title: "안녕",
    subtitle: "한로로",
    meta: "멜론TV",
    href: "/melon-tv/hello",
    onSelect: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("link");
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveAttribute("data-component", "card");
    await expect(card).toHaveAttribute("data-variant", "detailed");

    await userEvent.click(card);
    await expect(args.onSelect).toHaveBeenCalledTimes(1);

    card.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onSelect).toHaveBeenCalledTimes(2);
  },
};
