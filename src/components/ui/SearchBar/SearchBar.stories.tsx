import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2083-5747";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    placeholder: "지금 듣고 싶은 음악이 검색해주세요",
    onChange: fn(),
    onSubmit: fn(),
  },
  argTypes: {
    value: { control: "text" },
    defaultValue: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    autoFocus: { control: "boolean" },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Variants — mirrors the Figma `state` property                      */
/* ------------------------------------------------------------------ */

/** state=default — empty, placeholder visible. */
export const Default: Story = {};

/** state=complete — value typed, dark text shown. */
export const Complete: Story = {
  args: {
    defaultValue: "아이유",
  },
};

export const CustomPlaceholder: Story = {
  args: {
    placeholder: "아티스트, 곡명, 앨범으로 검색",
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "검색 불가",
    disabled: true,
  },
};

/* ------------------------------------------------------------------ */
/* Controlled usage demo                                              */
/* ------------------------------------------------------------------ */

export const Controlled: Story = {
  parameters: { layout: "padded" },
  render: (args) => {
    function ControlledDemo() {
      const [query, setQuery] = useState("");
      const [submitted, setSubmitted] = useState<string | null>(null);
      return (
        <div
          data-testid="controlled-demo"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-md)",
          }}
        >
          <SearchBar
            {...args}
            value={query}
            onChange={(next) => {
              setQuery(next);
              args.onChange?.(next);
            }}
            onSubmit={(next) => {
              setSubmitted(next);
              args.onSubmit?.(next);
            }}
          />
          <div
            style={{
              fontFamily: "var(--font-family-sans)",
              fontSize: "var(--font-size-12)",
              color: "var(--text-grey)",
            }}
          >
            <div data-testid="current-value">
              현재 입력: {query || "(비어 있음)"}
            </div>
            <div data-testid="submitted-value">
              제출됨: {submitted ?? "(아직 없음)"}
            </div>
          </div>
        </div>
      );
    }
    return <ControlledDemo />;
  },
};

/* ------------------------------------------------------------------ */
/* Gallery — every state side-by-side (with a play function)          */
/* ------------------------------------------------------------------ */

export const States: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      data-testid="states"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-md)",
      }}
    >
      <Row label="default">
        <SearchBar />
      </Row>
      <Row label="complete">
        <SearchBar defaultValue="아이유" />
      </Row>
      <Row label="disabled">
        <SearchBar defaultValue="검색 불가" disabled />
      </Row>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const wrapper = await canvas.findByTestId("states");

    /* Each documented state should render exactly once with the right
     * `data-state` / `data-disabled` attributes. */
    const defaultBars = wrapper.querySelectorAll(
      '[data-component="searchbar"][data-state="default"]:not([data-disabled])'
    );
    const completeBars = wrapper.querySelectorAll(
      '[data-component="searchbar"][data-state="complete"]:not([data-disabled])'
    );
    const disabledBars = wrapper.querySelectorAll(
      '[data-component="searchbar"][data-disabled]'
    );

    await expect(defaultBars).toHaveLength(1);
    await expect(completeBars).toHaveLength(1);
    await expect(disabledBars).toHaveLength(1);
  },
};

/* ------------------------------------------------------------------ */
/* Interaction — typing + Enter submit + icon click                   */
/* ------------------------------------------------------------------ */

export const Interaction: Story = {
  args: {
    onChange: fn(),
    onSubmit: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = await canvas.findByPlaceholderText(
      "지금 듣고 싶은 음악이 검색해주세요"
    );

    await userEvent.click(input);
    await userEvent.type(input, "뉴진스");

    /* Each character should have triggered onChange. */
    await expect(args.onChange).toHaveBeenCalled();
    await expect(input).toHaveValue("뉴진스");

    /* Pressing Enter inside the input should submit the form and the
     * latest value should be delivered to onSubmit. */
    await userEvent.keyboard("{Enter}");
    await expect(args.onSubmit).toHaveBeenCalledWith("뉴진스");

    /* Clicking the trailing search button should submit again. */
    const button = canvas.getByRole("button", { name: "검색" });
    await userEvent.click(button);
    await expect(args.onSubmit).toHaveBeenCalledTimes(2);
  },
};

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-md)",
      }}
    >
      <span
        style={{
          width: "80px",
          fontFamily: "var(--font-family-sans)",
          fontSize: "var(--font-size-12)",
          color: "var(--text-grey)",
        }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}
