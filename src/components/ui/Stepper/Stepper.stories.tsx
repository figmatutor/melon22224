import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Stepper } from "./Stepper";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2083-5753";

const meta = {
  title: "UI/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    onPrev: fn(),
    onNext: fn(),
    prevLabel: "이전",
    nextLabel: "다음",
  },
  argTypes: {
    onPrev: { action: "onPrev" },
    onNext: { action: "onNext" },
    disabledPrev: { control: "boolean" },
    disabledNext: { control: "boolean" },
    prevLabel: { control: "text" },
    nextLabel: { control: "text" },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default — both arrows enabled, idle state.
 * Matches Figma `state=default`.
 */
export const Default: Story = {};

/**
 * Focused — Figma `state=focused`. Implemented as `:focus-visible`,
 * so this story focuses the previous button programmatically to
 * illustrate the visual.
 */
export const FocusedPrev: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prev = canvas.getByRole("button", { name: "이전" });
    prev.focus();
    await expect(prev).toHaveFocus();
  },
};

export const FocusedNext: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole("button", { name: "다음" });
    next.focus();
    await expect(next).toHaveFocus();
  },
};

/**
 * Previous button disabled — typical "we're at the first page" state.
 */
export const DisabledPrev: Story = {
  args: {
    disabledPrev: true,
  },
};

/**
 * Next button disabled — typical "we're at the last page" state.
 */
export const DisabledNext: Story = {
  args: {
    disabledNext: true,
  },
};

/**
 * Both disabled — when there's nothing to step through at all.
 */
export const BothDisabled: Story = {
  args: {
    disabledPrev: true,
    disabledNext: true,
  },
};

/**
 * Interactive — exercises both click handlers via user-event.
 * Confirms the spec: clicks fire `onPrev` / `onNext` exactly once.
 */
export const Interactive: Story = {
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const prev = canvas.getByRole("button", { name: "이전" });
    const next = canvas.getByRole("button", { name: "다음" });

    await step("clicking prev fires onPrev", async () => {
      await userEvent.click(prev);
      await expect(args.onPrev).toHaveBeenCalledTimes(1);
    });

    await step("clicking next fires onNext", async () => {
      await userEvent.click(next);
      await expect(args.onNext).toHaveBeenCalledTimes(1);
    });
  },
};
