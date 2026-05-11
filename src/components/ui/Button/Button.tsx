import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { useState } from "react";
import { Icon, type IconName } from "../Icon";

/* ---------------------------------------------------------------- */
/* Public types                                                      */
/* ---------------------------------------------------------------- */

/**
 * Visual size of the button.
 *
 * Sizes mirror the Figma variant set (node 2083:5746):
 *
 * | size | height | text                       | typical use     |
 * | ---- | ------ | -------------------------- | --------------- |
 * | xl   | 52px   | 15px / SemiBold / lh 20    | hero / CTA      |
 * | sm   | 52px   | 15px / SemiBold / lh 20    | outline CTA     |
 * | md   | 40px   | 15px / SemiBold / lh 20    | default control |
 * | lg   | 24px   | 12px / Regular  / lh 18    | inline / chip   |
 *
 * The Figma names (xl/sm/md/lg) are intentionally kept 1:1 so codebase
 * usage matches the design tool. Do **not** read the names as a height
 * scale — `xl` and `sm` share the same metrics; `lg` is the smallest.
 */
export type ButtonSize = "xl" | "sm" | "md" | "lg";

/** Visual treatment — solid fill vs. bordered. */
export type ButtonStyle = "filled" | "outline";

/* ---------------------------------------------------------------- */
/* Token tables                                                      */
/*                                                                   */
/* Each table maps a (style, state) tuple to design tokens. Values   */
/* are CSS custom properties only — no raw hex.                      */
/* ---------------------------------------------------------------- */

type VisualState = "default" | "hover" | "pressed" | "focused" | "disabled";

interface PalettePair {
  background: string;
  text: string;
  /** Border `width style color`, or `null` for no border. */
  border: string | null;
  /** Box-shadow token, or `null`. */
  shadow: string | null;
}

const FILLED_PALETTE: Record<VisualState, PalettePair> = {
  default: {
    background: "var(--surface-accent)",
    text: "var(--border-default)",
    border: null,
    shadow: null,
  },
  hover: {
    background: "var(--surface-active)",
    text: "var(--border-default)",
    border: null,
    shadow: null,
  },
  pressed: {
    background: "var(--primitive-primary-800)",
    text: "var(--border-default)",
    border: null,
    shadow: null,
  },
  focused: {
    // Figma adds a 3px grey ring on focus over the pressed-color base.
    background: "var(--surface-pressed)",
    text: "var(--border-default)",
    border: "3px solid var(--border-default)",
    shadow: null,
  },
  disabled: {
    background: "var(--surface-grey)",
    text: "var(--text-disabled)",
    border: null,
    shadow: null,
  },
};

const OUTLINE_PALETTE: Record<VisualState, PalettePair> = {
  default: {
    background: "var(--surface-light-grey)",
    text: "var(--text-secondary-dark-grey)",
    border: "1.5px solid var(--border-default)",
    shadow: null,
  },
  hover: {
    background: "var(--surface-grey)",
    text: "var(--text-secondary-dark-grey)",
    border: "1.5px solid var(--border-default)",
    shadow: null,
  },
  pressed: {
    background: "var(--surface-grey)",
    text: "var(--text-secondary-dark-grey)",
    border: "1.5px solid var(--border-grey)",
    shadow: null,
  },
  focused: {
    background: "var(--surface-white)",
    text: "var(--text-secondary-dark-grey)",
    border: "1.5px solid var(--border-focused)",
    shadow: "var(--shadow-medium)",
  },
  disabled: {
    background: "transparent",
    text: "var(--text-disabled)",
    border: "1.5px solid var(--border-default)",
    shadow: null,
  },
};

/* ---------------------------------------------------------------- */
/* Size tables                                                       */
/*                                                                   */
/* All numeric values come from the design-tokens map. Where a Figma */
/* value has no exact token (e.g. lg's 6px vertical padding, lg's    */
/* 11px font), we substitute the closest existing token and surface  */
/* the deviation in the implementation report.                       */
/* ---------------------------------------------------------------- */

interface SizeMetrics {
  height: string;
  paddingX: string;
  paddingY: string;
  /** Padding used for icon-only variants (uniform). */
  paddingIconOnly: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: string;
  fontFamily: string;
  iconSize: number;
}

const SIZE_METRICS: Record<ButtonSize, SizeMetrics> = {
  // xl and sm in Figma share visual metrics — the difference is which
  // styles are populated in the variant set, not the geometry.
  xl: {
    height: "52px",
    paddingX: "var(--spacing-xl)", // 24
    paddingY: "var(--spacing-md)", // 16
    paddingIconOnly: "var(--spacing-md)",
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--spacing-lg)", // 20
    fontWeight: "var(--font-weight-semibold)",
    fontFamily: "var(--font-family-sans)",
    iconSize: 24,
  },
  sm: {
    height: "52px",
    paddingX: "var(--spacing-xl)",
    paddingY: "var(--spacing-md)",
    paddingIconOnly: "var(--spacing-md)",
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--spacing-lg)",
    fontWeight: "var(--font-weight-semibold)",
    fontFamily: "var(--font-family-sans)",
    iconSize: 24,
  },
  md: {
    height: "40px",
    paddingX: "var(--spacing-md)", // 16
    paddingY: "var(--spacing-sm)", // 12
    paddingIconOnly: "var(--spacing-xs)", // 8
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--spacing-lg)",
    fontWeight: "var(--font-weight-semibold)",
    fontFamily: "var(--font-family-sans)",
    iconSize: 24,
  },
  lg: {
    // Figma vertical padding 6px and font-size 11px have no token match —
    // substituting --spacing-xxs (4px) and --font-size-12 (12px). Reported.
    height: "24px",
    paddingX: "var(--spacing-xs)", // 8
    paddingY: "var(--spacing-xxs)", // 4 (Figma: 6)
    paddingIconOnly: "var(--spacing-xxs)",
    fontSize: "var(--font-size-12)", // Figma: 11
    lineHeight: "var(--line-height-18)", // 18 ✓
    fontWeight: "var(--font-weight-regular)",
    fontFamily: "var(--font-family-sans)",
    iconSize: 16,
  },
};

/* ---------------------------------------------------------------- */
/* ButtonProps                                                       */
/* ---------------------------------------------------------------- */

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children"> {
  /**
   * Button label content. Required for non-`iconOnly` buttons; ignored
   * (and replaced by the icon's accessible label) when `iconOnly` is set.
   */
  children?: ReactNode;
  /**
   * Visual size — see {@link ButtonSize}. Defaults to `md`.
   */
  size?: ButtonSize;
  /**
   * Visual style. Defaults to `filled`.
   */
  variant?: ButtonStyle;
  /**
   * Optional icon rendered before the label.
   */
  leadingIcon?: IconName;
  /**
   * Optional icon rendered after the label.
   */
  trailingIcon?: IconName;
  /**
   * When true, renders only an icon. Either `leadingIcon` or
   * `trailingIcon` must be provided; the first non-empty wins.
   * `aria-label` becomes required for accessibility.
   */
  iconOnly?: boolean;
  /**
   * Stretch the button to its container width.
   */
  fullWidth?: boolean;
  /**
   * Native button type. Defaults to `"button"` (avoiding accidental
   * form submission).
   */
  type?: "button" | "submit" | "reset";
}

/* ---------------------------------------------------------------- */
/* Implementation                                                    */
/* ---------------------------------------------------------------- */

function paletteFor(variant: ButtonStyle, state: VisualState): PalettePair {
  const table = variant === "filled" ? FILLED_PALETTE : OUTLINE_PALETTE;
  return table[state];
}

/**
 * Token-based button covering all Figma `Button` variants
 * (size × style × state, including icon-only).
 *
 * Hover / focus / active map to CSS state via inline handlers — they
 * are *not* exposed as props because they are runtime-only affordances.
 * `disabled` (a real semantic state) is exposed.
 */
export function Button({
  children,
  size = "md",
  variant = "filled",
  leadingIcon,
  trailingIcon,
  iconOnly = false,
  fullWidth = false,
  disabled = false,
  type = "button",
  className,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  onFocus,
  onBlur,
  ...rest
}: ButtonProps) {
  const [isHover, setHover] = useState(false);
  const [isPressed, setPressed] = useState(false);
  const [isFocused, setFocused] = useState(false);

  const metrics = SIZE_METRICS[size];

  // Determine effective visual state. Order of precedence matches the
  // way browsers paint pseudo-classes:
  //   disabled > active(pressed) > focus-visible > hover > default.
  const visualState: VisualState = disabled
    ? "disabled"
    : isPressed
    ? "pressed"
    : isFocused
    ? "focused"
    : isHover
    ? "hover"
    : "default";

  const palette = paletteFor(variant, visualState);

  const isIconOnly = iconOnly === true;
  const horizontalPadding = isIconOnly
    ? metrics.paddingIconOnly
    : metrics.paddingX;
  const verticalPadding = isIconOnly
    ? metrics.paddingIconOnly
    : metrics.paddingY;

  const style: CSSProperties = {
    // Layout
    display: fullWidth ? "flex" : "inline-flex",
    width: fullWidth ? "100%" : undefined,
    height: metrics.height,
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    paddingLeft: horizontalPadding,
    paddingRight: horizontalPadding,
    paddingTop: verticalPadding,
    paddingBottom: verticalPadding,
    gap: 0,

    // Visuals
    background: palette.background,
    color: palette.text,
    border: palette.border ?? "none",
    boxShadow: palette.shadow ?? undefined,
    borderRadius: "var(--radius-none)",
    overflow: "hidden",

    // Typography
    fontFamily: metrics.fontFamily,
    fontSize: metrics.fontSize,
    lineHeight: metrics.lineHeight,
    fontWeight: metrics.fontWeight,
    letterSpacing: 0,
    textAlign: "center",
    whiteSpace: "nowrap",

    // Interaction
    cursor: disabled ? "not-allowed" : "pointer",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",

    // Reset native button styles that would otherwise leak through
    margin: 0,
    appearance: "none",
  };

  // Single-icon mode renders only an icon; otherwise render the
  // leading icon, label (in its own padded slot to match Figma), and
  // optional trailing icon.
  let content: ReactNode;
  if (isIconOnly) {
    const iconName = leadingIcon ?? trailingIcon;
    content = iconName ? (
      <Icon name={iconName} size={metrics.iconSize} />
    ) : null;
  } else {
    content = (
      <>
        {leadingIcon ? (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon name={leadingIcon} size={metrics.iconSize} />
          </span>
        ) : null}
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: "var(--spacing-xs)",
            paddingRight: "var(--spacing-xs)",
            flexShrink: 0,
          }}
        >
          {children}
        </span>
        {trailingIcon ? (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon name={trailingIcon} size={metrics.iconSize} />
          </span>
        ) : null}
      </>
    );
  }

  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      className={className}
      style={style}
      data-component="button"
      data-variant={variant}
      data-size={size}
      data-state={visualState}
      data-icon-only={isIconOnly ? "true" : undefined}
      onMouseEnter={(event) => {
        if (!disabled) setHover(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        if (!disabled) {
          setHover(false);
          setPressed(false);
        }
        onMouseLeave?.(event);
      }}
      onMouseDown={(event) => {
        if (!disabled) setPressed(true);
        onMouseDown?.(event);
      }}
      onMouseUp={(event) => {
        if (!disabled) setPressed(false);
        onMouseUp?.(event);
      }}
      onFocus={(event) => {
        if (!disabled) setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        if (!disabled) setFocused(false);
        onBlur?.(event);
      }}
    >
      {content}
    </button>
  );
}
