import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navbar, type NavbarUtilItem } from "./Navbar";
import type { GnbmenuItem } from "../Gnbmenu/Gnbmenu";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/?node-id=35-13955";

const LEADING_UTIL: NavbarUtilItem = { id: "label", label: "Label" };

const TRAILING_UTILS: NavbarUtilItem[] = [
  { id: "ticket", label: "Label", icon: "ticket" },
  { id: "label-2", label: "Label" },
  { id: "label-3", label: "Label" },
  { id: "label-4", label: "Label" },
];

const GNB_ITEMS: GnbmenuItem[] = [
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

const GNB_TRAILING: GnbmenuItem = { id: "more", label: "더보기" };

const meta = {
  title: "UI/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    leadingUtilItem: LEADING_UTIL,
    trailingUtilItems: TRAILING_UTILS,
    selectedUtilId: "ticket",
    onUtilSelect: fn(),
    searchBarProps: {
      placeholder: "지금 듣고 싶은 음악이 검색해주세요",
      onSubmit: fn(),
      onChange: fn(),
    },
    trendingKeyword: {
      label: "인기 검색어",
      rank: 4,
      keyword: "LE SSERAFIM (르세라핌)",
      trend: { direction: "up", delta: 8 },
    },
    gnbItems: GNB_ITEMS,
    gnbTrailingItem: GNB_TRAILING,
    selectedGnbId: undefined,
    onGnbSelect: fn(),
    width: "1048px",
  },
  argTypes: {
    selectedGnbId: {
      control: "select",
      options: [undefined, ...GNB_ITEMS.map((it) => it.id), GNB_TRAILING.id],
    },
    selectedUtilId: {
      control: "select",
      options: [
        undefined,
        LEADING_UTIL.id,
        ...TRAILING_UTILS.map((it) => it.id),
      ],
    },
    width: { control: "text" },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Variants                                                            */
/* ------------------------------------------------------------------ */

/** Default — matches the Figma frame (1048px, all rows populated). */
export const Default: Story = {};

/** First GNB tab focused. */
export const GnbFirstSelected: Story = {
  args: {
    selectedGnbId: "today",
  },
};

/** Trailing GNB item focused (right-aligned "더보기"). */
export const GnbTrailingSelected: Story = {
  args: {
    selectedGnbId: "more",
  },
};

/** Without the trending-keyword teaser. */
export const WithoutTrendingKeyword: Story = {
  args: {
    trendingKeyword: null,
  },
};

/** Without any util-row tabs. */
export const WithoutUtilTabs: Story = {
  args: {
    leadingUtilItem: undefined,
    trailingUtilItems: [],
    selectedUtilId: undefined,
  },
};

/** Stretched to the full viewport (typical site-header usage). */
export const FullWidth: Story = {
  args: {
    width: "100%",
  },
};

/* ------------------------------------------------------------------ */
/* Interaction                                                         */
/* ------------------------------------------------------------------ */

/**
 * Verifies that clicking a GNB tab fires `onGnbSelect` with the
 * corresponding item id.
 */
export const GnbClickFiresOnSelect: Story = {
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("clicking '차트' fires onGnbSelect", async () => {
      const chart = canvas.getByText("차트");
      await userEvent.click(chart);
      expect(args.onGnbSelect).toHaveBeenCalledWith("chart", expect.anything());
    });
  },
};
