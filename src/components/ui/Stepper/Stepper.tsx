import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { Icon } from "../Icon";

export interface StepperProps {
  /**
   * Optional click handler for the previous (left) button.
   */
  onPrev?: () => void;
  /**
   * Optional click handler for the next (right) button.
   */
  onNext?: () => void;
  /**
   * When true, the previous (left) button is disabled.
   */
  disabledPrev?: boolean;
  /**
   * When true, the next (right) button is disabled.
   */
  disabledNext?: boolean;
  /**
   * Accessible label for the previous (left) button. Defaults to "이전".
   */
  prevLabel?: string;
  /**
   * Accessible label for the next (right) button. Defaults to "다음".
   */
  nextLabel?: string;
  /**
   * Optional class name applied to the wrapping element.
   */
  className?: string;
}

/* ---------------------------------------------------------------- */
/* Shared styles                                                     */
/* ---------------------------------------------------------------- */

const wrapStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  /*
   * The two buttons share their middle border (1px overlap) so the
   * combined control reads as a single segmented stepper, matching the
   * Figma design where the right button sits flush against the left.
   */
};

const baseButtonStyle: CSSProperties = {
  position: "relative",
  width: "18px",
  height: "16px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  margin: 0,
  background: "var(--surface-white)",
  border: "1px solid var(--border-default)",
  color: "var(--icon-grey)",
  cursor: "pointer",
  boxSizing: "border-box",
  /* Remove default UA tap highlight on touch devices. */
  WebkitTapHighlightColor: "transparent",
};

const prevButtonStyle: CSSProperties = {
  ...baseButtonStyle,
  borderTopLeftRadius: "var(--radius-sm)",
  borderBottomLeftRadius: "var(--radius-sm)",
  borderTopRightRadius: 0,
  borderBottomRightRadius: 0,
  /*
   * Pull the next sibling 1px so the inner borders overlap rather than
   * doubling up; keeps the visual width at 35px (18 + 18 - 1) per Figma.
   */
  marginRight: "-1px",
};

const nextButtonStyle: CSSProperties = {
  ...baseButtonStyle,
  borderTopRightRadius: "var(--radius-sm)",
  borderBottomRightRadius: "var(--radius-sm)",
  borderTopLeftRadius: 0,
  borderBottomLeftRadius: 0,
};

const disabledStyle: CSSProperties = {
  borderColor: "var(--border-disabled)",
  color: "var(--icon-disabled)",
  cursor: "not-allowed",
};

/* ---------------------------------------------------------------- */
/* Per-button focus / hover handling                                 */
/*                                                                   */
/* Figma defines a `state=focused` variant where the border switches */
/* to `--border-grey`. We implement that as a runtime focus-visible  */
/* style (rather than a prop) so users get a real keyboard a11y      */
/* affordance. Hover follows the same visual treatment.              */
/* ---------------------------------------------------------------- */

interface StepperButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  side: "prev" | "next";
  disabled?: boolean;
}

function StepperButton({
  side,
  disabled,
  style,
  onFocus,
  onBlur,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: StepperButtonProps) {
  const baseStyle = side === "prev" ? prevButtonStyle : nextButtonStyle;
  const composed: CSSProperties = {
    ...baseStyle,
    ...(disabled ? disabledStyle : null),
    ...style,
  };

  /* We need to elevate the focused/hovered button above its sibling so
   * the darker border is not clipped by the neighbouring button. Setting
   * z-index on focus/hover via inline handlers keeps everything in one
   * file and avoids needing a new global stylesheet. */
  return (
    <button
      type="button"
      disabled={disabled}
      style={composed}
      onFocus={(e) => {
        if (!disabled) {
          e.currentTarget.style.borderColor = "var(--border-grey)";
          e.currentTarget.style.zIndex = "1";
        }
        onFocus?.(e);
      }}
      onBlur={(e) => {
        if (!disabled) {
          e.currentTarget.style.borderColor = "var(--border-default)";
          e.currentTarget.style.zIndex = "";
        }
        onBlur?.(e);
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.borderColor = "var(--border-grey)";
          e.currentTarget.style.zIndex = "1";
        }
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.borderColor = "var(--border-default)";
          e.currentTarget.style.zIndex = "";
        }
        onMouseLeave?.(e);
      }}
      {...rest}
    />
  );
}

/* ---------------------------------------------------------------- */
/* Public component                                                  */
/* ---------------------------------------------------------------- */

/**
 * Compact paginator stepper composed of a left / right button pair.
 * Mirrors the Figma `Stepper` component (node 2083:5753).
 *
 * The control is intentionally tiny (35x16) — used in places like
 * the Melon home carousel paddle. For a richer numeric stepper see a
 * dedicated `NumberStepper` component (not implemented here).
 */
export function Stepper({
  onPrev,
  onNext,
  disabledPrev = false,
  disabledNext = false,
  prevLabel = "이전",
  nextLabel = "다음",
  className,
}: StepperProps) {
  return (
    <div
      className={className}
      style={wrapStyle}
      role="group"
      aria-label="Stepper"
      data-component="stepper"
    >
      <StepperButton
        side="prev"
        disabled={disabledPrev}
        onClick={onPrev}
        aria-label={prevLabel}
        data-side="prev"
      >
        <Icon name="nav-arrow-left" size={16} />
      </StepperButton>
      <StepperButton
        side="next"
        disabled={disabledNext}
        onClick={onNext}
        aria-label={nextLabel}
        data-side="next"
      >
        <Icon name="nav-arrow-right" size={16} />
      </StepperButton>
    </div>
  );
}
