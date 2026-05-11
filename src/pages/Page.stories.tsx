import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { MemoryRouter } from "react-router-dom";
import { Page } from "./Page";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=50-7707";

const meta = {
  title: "Pages/Page",
  component: Page,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  // Page composes <Navbar /> + <Footer /> which may use react-router
  // primitives in the future. Wrapping in a MemoryRouter keeps the story
  // self-contained and removes any reliance on the dev BrowserRouter.
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/page"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default — the full Figma frame (1920×1345 macro layout, 1048px content
 * column). Mirrors node `50:7707`.
 */
export const Default: Story = {};

/**
 * Smoke-test play function: ensures the core landmarks of the page are
 * rendered (header section titles, the bottom notice block, etc.).
 */
export const RendersCoreSections: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Section titles unique to this Figma frame.
    expect(await canvas.findByText("최신 앨범")).toBeInTheDocument();
    expect(await canvas.findByText("인기 있어요")).toBeInTheDocument();
    expect(await canvas.findByText("멜론차트")).toBeInTheDocument();
    expect(await canvas.findByText("공지사항")).toBeInTheDocument();

    // The compact and detailed grids render six cards each (12 total).
    const grids = canvasElement.querySelectorAll('[data-part$="-grid"]');
    expect(grids.length).toBe(2);

    const compactGrid = canvasElement.querySelector(
      '[data-part="compact-grid"]'
    );
    expect(compactGrid?.children.length).toBe(6);

    const detailedGrid = canvasElement.querySelector(
      '[data-part="detailed-grid"]'
    );
    expect(detailedGrid?.children.length).toBe(6);
  },
};
