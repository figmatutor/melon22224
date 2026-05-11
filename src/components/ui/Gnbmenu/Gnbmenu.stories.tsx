import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Gnbmenu, type GnbmenuItem } from "./Gnbmenu";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=31-26337";

const PRIMARY_ITEMS: GnbmenuItem[] = [
  { id: "today", label: "투데이" },
  { id: "chart", label: "차트" },
  { id: "latest", label: "최신음악" },
  { id: "genre", label: "장르음악" },
  { id: "themed", label: "테마음악" },
  { id: "djing", label: "DJ" },
  { id: "video", label: "뮤직비디오" },
  { id: "artist", label: "아티스트" },
  { id: "magazine", label: "매거진" },
];

const TRAILING_ITEM: GnbmenuItem = { id: "more", label: "더보기" };

const meta = {
  title: "UI/Gnbmenu",
  component: Gnbmenu,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    items: PRIMARY_ITEMS,
    trailingItem: TRAILING_ITEM,
    selectedId: undefined,
    withBottomBorder: true,
    onSelect: fn(),
    onNavigate: fn(),
  },
  argTypes: {
    selectedId: {
      control: "select",
      options: [
        undefined,
        ...PRIMARY_ITEMS.map((it) => it.id),
        TRAILING_ITEM.id,
      ],
    },
    withBottomBorder: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "1008px", maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Gnbmenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Variants                                                            */
/* ------------------------------------------------------------------ */

/** Default — nine primary tabs, plus a trailing utility tab. */
export const Default: Story = {};

/** First tab focused (Figma `Tab-lg state=focused`). */
export const FirstSelected: Story = {
  args: {
    selectedId: "today",
  },
};

/** Trailing item focused — verifies the right-aligned slot tracks selection. */
export const TrailingSelected: Story = {
  args: {
    selectedId: "more",
  },
};

/** Without the bottom divider (e.g. when stacked above another bordered surface). */
export const WithoutBottomBorder: Story = {
  args: {
    withBottomBorder: false,
  },
};

/** One disabled item — confirms the tab does not fire `onSelect`. */
export const WithDisabledItem: Story = {
  args: {
    items: PRIMARY_ITEMS.map((it) =>
      it.id === "djing" ? { ...it, disabled: true } : it
    ),
  },
};

/* ------------------------------------------------------------------ */
/* Interaction                                                         */
/* ------------------------------------------------------------------ */

/**
 * Verifies that clicking a tab fires `onSelect` with the item's id and
 * that disabled tabs do NOT.
 */
export const ClickFiresOnSelect: Story = {
  args: {
    items: PRIMARY_ITEMS.map((it) =>
      it.id === "djing" ? { ...it, disabled: true } : it
    ),
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("click an enabled tab fires onSelect", async () => {
      const chart = canvas.getByText("차트");
      await userEvent.click(chart);
      expect(args.onSelect).toHaveBeenCalledWith("chart", expect.anything());
    });

    await step("clicking a disabled tab does not fire onSelect", async () => {
      const callsBefore = (args.onSelect as ReturnType<typeof fn>).mock.calls
        .length;
      const dj = canvas.getByText("DJ");
      await userEvent.click(dj);
      const callsAfter = (args.onSelect as ReturnType<typeof fn>).mock.calls
        .length;
      expect(callsAfter).toBe(callsBefore);
    });
  },
};
