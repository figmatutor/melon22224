import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Banner } from "./Banner";
import { Button } from "../Button";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=50-12922";

// 1×1 transparent placeholder so stories render deterministically
// without depending on the temporary Figma asset URLs (which expire).
const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 320'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
      "<stop offset='0%' stop-color='%23505050'/>" +
      "<stop offset='100%' stop-color='%231a1a1a'/></linearGradient></defs>" +
      "<rect width='240' height='320' fill='url(%23g)'/></svg>"
  );

const meta = {
  title: "UI/Banner",
  component: Banner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    orientation: {
      control: { type: "inline-radio" },
      options: ["vertical", "horizontal"],
    },
  },
  args: {
    imageSrc: PLACEHOLDER_IMG,
    imageAlt: "",
  },
} satisfies Meta<typeof Banner>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Default — vertical orientation with the full Figma caption
 * (eyebrow + title + description), matching node `50:12921`.
 */
export const Vertical: Story = {
  args: {
    orientation: "vertical",
    eyebrow: "Melon Event",
    title: "홍이삭",
    description: "단독 콘서트 'Sway' 초대 이벤트",
  },
};

/**
 * Vertical banner without the description line — useful when copy
 * needs to breathe.
 */
export const VerticalTitleOnly: Story = {
  args: {
    orientation: "vertical",
    eyebrow: "Melon Event",
    title: "홍이삭",
  },
};

/**
 * Vertical banner that surfaces a CTA inside the caption strip.
 * Reuses the existing Button component (no internal button rendering).
 */
export const VerticalWithAction: Story = {
  args: {
    orientation: "vertical",
    eyebrow: "Melon Event",
    title: "홍이삭",
    description: "단독 콘서트 'Sway' 초대 이벤트",
    action: (
      <Button size="lg" variant="filled">
        자세히
      </Button>
    ),
  },
};

/**
 * Horizontal — image-only block matching Figma node `50:12920`.
 */
export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
  },
};

/**
 * Horizontal banner with a centered CTA. Mirrors the second tile in
 * the Figma board (Beethoven musical promo with a "예매하기" button).
 */
export const HorizontalWithAction: Story = {
  args: {
    orientation: "horizontal",
    action: (
      <Button size="lg" variant="filled">
        멜론티켓에서 예매하기
      </Button>
    ),
  },
};

/**
 * Banner stretched to fill its container width (height keeps the
 * orientation default unless overridden via style).
 */
export const FullWidthVertical: Story = {
  args: {
    orientation: "vertical",
    eyebrow: "Melon Event",
    title: "홍이삭",
    description: "단독 콘서트 'Sway' 초대 이벤트",
    fullWidth: true,
  },
  parameters: {
    layout: "padded",
  },
  decorators: [
    (StoryFn) => (
      <div style={{ width: 360 }}>
        <StoryFn />
      </div>
    ),
  ],
};

/**
 * Interaction test — verifies that the action button hosted inside
 * the banner is clickable and propagates events to the consumer.
 */
export const ActionInteracts: Story = {
  args: {
    orientation: "vertical",
    eyebrow: "Melon Event",
    title: "홍이삭",
    description: "단독 콘서트 'Sway' 초대 이벤트",
    action: (
      <Button size="lg" variant="filled" onClick={fn()}>
        자세히
      </Button>
    ),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const banner = canvas.getByRole("region");
    await expect(banner).toBeInTheDocument();
    await expect(banner).toHaveAttribute("data-orientation", "vertical");

    const button = canvas.getByRole("button", { name: "자세히" });
    await userEvent.click(button);

    const action = (
      args.action as { props: { onClick: ReturnType<typeof fn> } }
    ).props.onClick;
    await expect(action).toHaveBeenCalledTimes(1);
  },
};
