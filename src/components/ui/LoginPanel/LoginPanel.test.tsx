/**
 * Vitest + jsdom is not yet configured at the project level (the existing
 * `Logo.test.tsx` documents the same caveat). The tests below are written
 * against the documented public contract so they will run unchanged once
 * the test runner is enabled.
 */

import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { LoginPanel } from "./LoginPanel";

describe("LoginPanel", () => {
  it("renders default tagline, signup label, and login label", () => {
    const { container, getByRole } = render(<LoginPanel />);
    expect(container.textContent).toContain("멜론을 더 안전하게 이용하세요.");
    expect(getByRole("tab").textContent).toContain("회원가입");
    expect(getByRole("button").textContent).toContain("로그인");
  });

  it("respects custom labels for tagline, signup, and login", () => {
    const { container, getByRole } = render(
      <LoginPanel tagline="안내문" signupLabel="가입" loginLabel="Sign in" />
    );
    expect(container.textContent).toContain("안내문");
    expect(getByRole("tab").textContent).toContain("가입");
    expect(getByRole("button").textContent).toContain("Sign in");
  });

  it("marks the signup tab aria-selected when signupSelected is true", () => {
    const { getByRole } = render(<LoginPanel signupSelected />);
    expect(getByRole("tab").getAttribute("aria-selected")).toBe("true");
  });

  it("does NOT mark the signup tab aria-selected by default", () => {
    const { getByRole } = render(<LoginPanel />);
    expect(getByRole("tab").getAttribute("aria-selected")).toBe("false");
  });

  it("disables only the login button when disabled is true", () => {
    const { getByRole } = render(<LoginPanel disabled />);
    const loginButton = getByRole("button") as HTMLButtonElement;
    expect(loginButton.disabled).toBe(true);
    // signup tab is a navigation link — it must remain interactive.
    const signupTab = getByRole("tab") as HTMLButtonElement;
    expect(signupTab.disabled).toBe(false);
  });

  it("fires onLoginClick when the login button is clicked", () => {
    const onLoginClick = vi.fn();
    const { getByRole } = render(<LoginPanel onLoginClick={onLoginClick} />);
    fireEvent.click(getByRole("button"));
    expect(onLoginClick).toHaveBeenCalledTimes(1);
  });

  it("fires onSignupClick when the signup tab is clicked", () => {
    const onSignupClick = vi.fn();
    const { getByRole } = render(<LoginPanel onSignupClick={onSignupClick} />);
    fireEvent.click(getByRole("tab"));
    expect(onSignupClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onLoginClick when disabled", () => {
    const onLoginClick = vi.fn();
    const { getByRole } = render(
      <LoginPanel disabled onLoginClick={onLoginClick} />
    );
    fireEvent.click(getByRole("button"));
    expect(onLoginClick).not.toHaveBeenCalled();
  });

  it("forwards extra div props (className, data-*) to the panel root", () => {
    const { container } = render(
      <LoginPanel className="custom-panel" data-testid="my-panel" />
    );
    const root = container.querySelector(
      '[data-component="login-panel"]'
    ) as HTMLElement | null;
    expect(root).not.toBeNull();
    expect(root?.classList.contains("custom-panel")).toBe(true);
    expect(root?.getAttribute("data-testid")).toBe("my-panel");
  });
});
