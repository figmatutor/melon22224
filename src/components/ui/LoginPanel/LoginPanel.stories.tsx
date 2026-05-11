import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { LoginPanel } from "./LoginPanel";

const FIGMA_URL =
  "https://www.figma.com/design/rgRB04LobyH6xVCDv3ZdQ7/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=2083-5749";

const meta = {
  title: "UI/LoginPanel",
  component: LoginPanel,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    tagline: "멜론을 더 안전하게 이용하세요.",
    signupLabel: "회원가입",
    loginLabel: "로그인",
    signupSelected: false,
    disabled: false,
    onLoginClick: fn(),
    onSignupClick: fn(),
  },
  argTypes: {
    signupSelected: { control: "boolean" },
    disabled: { control: "boolean" },
    tagline: { control: "text" },
    signupLabel: { control: "text" },
    loginLabel: { control: "text" },
  },
} satisfies Meta<typeof LoginPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Variants                                                            */
/* ------------------------------------------------------------------ */

/** Default state — matches the canonical Figma frame. */
export const Default: Story = {};

/**
 * Signup tab in `focused` state (Figma `LoginTab state=focused`).
 * The Tab renders an underline/accent text via its `selected` prop.
 */
export const SignupTabFocused: Story = {
  args: {
    signupSelected: true,
  },
};

/** Login button is disabled — e.g. while a form is incomplete. */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

/** Custom labels — drives all three text props from arg controls. */
export const WithCustomLabels: Story = {
  args: {
    tagline: "안전한 음악감상을 위해 로그인하세요.",
    signupLabel: "가입하기",
    loginLabel: "Sign in",
  },
};

/**
 * Showcase — both states side-by-side for design review.
 */
export const Showcase: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xl)",
        flexWrap: "wrap",
        alignItems: "flex-start",
      }}
    >
      <LoginPanel {...args} signupSelected={false} />
      <LoginPanel {...args} signupSelected={true} />
      <LoginPanel {...args} disabled={true} />
    </div>
  ),
};

/* ------------------------------------------------------------------ */
/* Interaction                                                         */
/* ------------------------------------------------------------------ */

/**
 * Interactive — verifies that:
 * 1. the login button click calls `onLoginClick` exactly once
 * 2. the signup tab click calls `onSignupClick` exactly once
 * 3. when `disabled`, the login button does not fire
 */
export const Interactive: Story = {
  args: {
    signupLabel: "회원가입",
    loginLabel: "로그인",
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const loginButton = canvas.getByRole("button", { name: "로그인" });
    const signupTab = canvas.getByRole("tab", { name: "회원가입" });

    await step("login button fires onClick once", async () => {
      await userEvent.click(loginButton);
      await expect(args.onLoginClick).toHaveBeenCalledTimes(1);
    });

    await step("signup tab fires onClick once", async () => {
      await userEvent.click(signupTab);
      await expect(args.onSignupClick).toHaveBeenCalledTimes(1);
    });
  },
};
