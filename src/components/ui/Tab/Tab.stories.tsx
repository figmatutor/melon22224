import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Tab, TabList, type TabSize, type TabState } from "./Tab";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2-11161";

const meta = {
  title: "UI/Tab",
  component: Tab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    size: "md",
    children: "Label",
    icon: "ticket",
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["lg", "md", "sm"] satisfies TabSize[],
    },
    state: {
      control: "inline-radio",
      options: [undefined, "default", "hover", "focused", "disabled"],
    },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    icon: {
      control: "select",
      options: [undefined, "ticket"],
    },
  },
} satisfies Meta<typeof Tab>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Single-tab variants — every size × state combination               */
/* ------------------------------------------------------------------ */

export const Default: Story = {
  args: { size: "md", state: "default", children: "Label", icon: "ticket" },
};

export const Hover: Story = {
  args: { size: "md", state: "hover", children: "Label", icon: "ticket" },
};

export const Focused: Story = {
  args: { size: "md", state: "focused", children: "Label", icon: "ticket" },
};

export const Disabled: Story = {
  args: { size: "md", state: "disabled", children: "Label", icon: "ticket" },
};

export const LargeDefault: Story = {
  args: { size: "lg", state: "default", children: "Labled", icon: "ticket" },
};

export const LargeHover: Story = {
  args: { size: "lg", state: "hover", children: "Labled", icon: "ticket" },
};

export const LargeFocused: Story = {
  args: { size: "lg", state: "focused", children: "Labled", icon: "ticket" },
};

export const LargeDisabled: Story = {
  args: { size: "lg", state: "disabled", children: "Labled", icon: "ticket" },
};

export const SmallDefault: Story = {
  args: { size: "sm", state: "default", children: "menu", icon: undefined },
};

export const SmallHover: Story = {
  args: { size: "sm", state: "hover", children: "menu", icon: undefined },
};

export const SmallFocused: Story = {
  args: { size: "sm", state: "focused", children: "menu", icon: undefined },
};

export const SmallDisabled: Story = {
  args: { size: "sm", state: "disabled", children: "menu", icon: undefined },
};

/* ------------------------------------------------------------------ */
/* Matrix — every size × state on one canvas                          */
/* ------------------------------------------------------------------ */

const SIZES: TabSize[] = ["lg", "md", "sm"];
const STATES: TabState[] = ["default", "hover", "focused", "disabled"];

export const Matrix: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      data-testid="matrix"
      style={{
        display: "grid",
        gridTemplateColumns: `auto repeat(${STATES.length}, auto)`,
        gap: "var(--spacing-lg)",
        alignItems: "center",
      }}
    >
      <span />
      {STATES.map((s) => (
        <span
          key={s}
          style={{
            fontFamily: "var(--font-family-sans)",
            fontSize: "var(--font-size-12)",
            color: "var(--text-grey)",
            textTransform: "capitalize",
          }}
        >
          {s}
        </span>
      ))}
      {SIZES.map((size) => (
        <Row key={size} size={size} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const matrix = await canvas.findByTestId("matrix");

    // 3 sizes × 4 states = 12 tabs in the matrix.
    const tabs = matrix.querySelectorAll('[role="tab"]');
    await expect(tabs.length).toBe(SIZES.length * STATES.length);

    // Every documented state must be exposed via data-tab-state.
    for (const state of STATES) {
      const found = matrix.querySelectorAll(`[data-tab-state="${state}"]`);
      expect(found.length).toBe(SIZES.length);
    }

    // Every documented size must be exposed via data-tab-size.
    for (const size of SIZES) {
      const found = matrix.querySelectorAll(`[data-tab-size="${size}"]`);
      expect(found.length).toBe(STATES.length);
    }

    // The disabled tabs must actually be disabled at the DOM level.
    const disabledTabs = matrix.querySelectorAll('[data-tab-state="disabled"]');
    disabledTabs.forEach((el) => {
      expect((el as HTMLButtonElement).disabled).toBe(true);
    });
  },
};

function Row({ size }: { size: TabSize }) {
  const label = size === "sm" ? "menu" : size === "lg" ? "Labled" : "Label";
  return (
    <>
      <span
        style={{
          fontFamily: "var(--font-family-sans)",
          fontSize: "var(--font-size-12)",
          color: "var(--text-grey)",
        }}
      >
        Tab-{size}
      </span>
      {STATES.map((state) => (
        <Tab
          key={state}
          size={size}
          state={state}
          icon={size === "sm" ? undefined : "ticket"}
        >
          {label}
        </Tab>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* TabList — a row of tabs with auto-inserted dividers                */
/* ------------------------------------------------------------------ */

export const TabListMd: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <TabList data-testid="tablist-md">
      <Tab size="md" state="hover" icon="ticket">
        Label
      </Tab>
      <Tab size="md">Label</Tab>
      <Tab size="md">Label</Tab>
      <Tab size="md">Label</Tab>
    </TabList>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = await canvas.findByTestId("tablist-md");
    expect(list.getAttribute("role")).toBe("tablist");

    const tabs = list.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(4);

    // 4 tabs → 3 dividers between them.
    const dividers = list.querySelectorAll("[data-tab-divider]");
    expect(dividers.length).toBe(3);
  },
};

export const TabListSm: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <TabList>
      <Tab size="sm">menu</Tab>
      <Tab size="sm">menu</Tab>
      <Tab size="sm">menu</Tab>
    </TabList>
  ),
};

export const TabListWithoutDividers: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <TabList withDividers={false}>
      <Tab size="lg" selected icon="ticket">
        Labled
      </Tab>
      <Tab size="lg" icon="ticket">
        Labled
      </Tab>
    </TabList>
  ),
};
