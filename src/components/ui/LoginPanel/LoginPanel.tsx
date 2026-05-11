import type { CSSProperties, HTMLAttributes, MouseEventHandler } from "react";
import { Button } from "../Button/Button";
import { Tab } from "../Tab/Tab";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface LoginPanelProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onClick"> {
  /**
   * Caption shown in the top-left of the panel.
   * Defaults to the Figma copy: "멜론을 더 안전하게 이용하세요."
   */
  tagline?: string;
  /**
   * Label of the signup tab in the top-right.
   * Defaults to "회원가입" (Figma asset is clipped to "회원가").
   */
  signupLabel?: string;
  /**
   * Whether the signup tab renders as the currently focused / selected
   * tab (`LoginTab state=focused` in Figma). Defaults to `false`.
   */
  signupSelected?: boolean;
  /**
   * Label for the primary CTA button. Defaults to "로그인".
   */
  loginLabel?: string;
  /**
   * Click handler for the signup tab.
   */
  onSignupClick?: MouseEventHandler<HTMLButtonElement>;
  /**
   * Click handler for the primary login button.
   */
  onLoginClick?: MouseEventHandler<HTMLButtonElement>;
  /**
   * Disable the login button. The signup tab is unaffected (it is a
   * navigation link, not a form submit).
   */
  disabled?: boolean;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * LoginPanel — composite panel that bundles a tagline, a signup-tab
 * navigation link, and a primary "로그인" CTA. Mirrors the Figma node
 * `2083:5749 → login (280×117)`.
 *
 * The component composes existing design-system primitives:
 * - `<Tab size="sm">` for the signup link (focused/default state)
 * - `<Button variant="filled" size="xl" fullWidth>` for the CTA
 *
 * No raw colors or spacings are introduced — every visual token comes
 * from `src/tokens/`.
 *
 * NOTE: Figma uses an 11px caption font (`FontSize/C1Caption`). There
 * is no 11px token in the design system, so this component substitutes
 * `--font-size-12`, matching the same approximation Button uses for its
 * `lg` size. The discrepancy is documented in the component report.
 */
export function LoginPanel({
  tagline = "멜론을 더 안전하게 이용하세요.",
  signupLabel = "회원가입",
  signupSelected = false,
  loginLabel = "로그인",
  onSignupClick,
  onLoginClick,
  disabled = false,
  className,
  style,
  ...rest
}: LoginPanelProps) {
  const panelStyle: CSSProperties = {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--spacing-xs)",
    width: "280px",
    paddingTop: "var(--spacing-xl)",
    paddingBottom: "var(--spacing-xl)",
    paddingLeft: "var(--spacing-lg)",
    paddingRight: "var(--spacing-lg)",
    background: "var(--surface-light-grey)",
    border: "1px solid var(--border-default)",
    borderRadius: "var(--radius-none)",
    ...style,
  };

  const topRowStyle: CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    width: "100%",
  };

  const taglineStyle: CSSProperties = {
    margin: 0,
    fontFamily: "var(--font-family-sans)",
    // Figma uses 11px (FontSize/C1Caption); no exact token exists.
    // Approximated to --font-size-12, mirroring Button's lg-size policy.
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--line-height-18)",
    fontWeight: "var(--font-weight-regular)",
    color: "var(--text-light-grey)",
    whiteSpace: "nowrap",
  };

  return (
    <div
      {...rest}
      className={className}
      style={panelStyle}
      data-component="login-panel"
      data-signup-selected={signupSelected ? "true" : undefined}
    >
      <div style={topRowStyle}>
        <p style={taglineStyle}>{tagline}</p>
        <Tab
          size="sm"
          selected={signupSelected}
          onClick={onSignupClick}
          data-login-panel-signup=""
        >
          {signupLabel}
        </Tab>
      </div>
      <Button
        variant="filled"
        size="xl"
        fullWidth
        disabled={disabled}
        onClick={onLoginClick}
        data-login-panel-cta=""
      >
        {loginLabel}
      </Button>
    </div>
  );
}
