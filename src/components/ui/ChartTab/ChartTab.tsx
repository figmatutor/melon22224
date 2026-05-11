import {
  forwardRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Icon, type IconName } from "../Icon";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * Visual state of a chart tab.
 *
 * - `default`  — inactive tab. Light grey label, 1px grey top border.
 * - `focused`  — active/selected tab. Secondary-green label, 2px green
 *   top border. Optional left icon visible.
 *
 * Maps directly to the Figma "Chart/Tab" component variants.
 */
export type ChartTabState = "default" | "focused";

export interface ChartTabProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> {
  /**
   * Force a specific visual state. When omitted, the tab uses its native
   * interactive state and `selected` to derive the visual.
   */
  state?: ChartTabState;
  /**
   * Whether this tab is currently selected. Drives `aria-selected` and
   * the `focused` visual when `state` is not explicitly set.
   */
  selected?: boolean;
  /**
   * Optional left-side icon. Accepts an icon name from the design-system
   * icon set, or any custom node. Defaults to `undefined` (no icon).
   */
  icon?: IconName | ReactNode;
  /** Tab label. */
  children: ReactNode;
}

/* ------------------------------------------------------------------ */
/* ChartTab                                                            */
/* ------------------------------------------------------------------ */

/**
 * A single chart tab trigger. Used inside a horizontal tab strip such as
 * `<ChartElementTab>` (which composes 3 ChartTabs side-by-side). Each tab
 * is 94px wide and shows a top border that thickens and changes color
 * when focused.
 */
export const ChartTab = forwardRef<HTMLButtonElement, ChartTabProps>(
  function ChartTab(
    {
      state,
      selected = false,
      icon,
      children,
      className,
      style,
      type = "button",
      role = "tab",
      onClick,
      ...rest
    },
    ref
  ) {
    const effectiveState: ChartTabState =
      state ?? (selected ? "focused" : "default");

    const isFocused = effectiveState === "focused";

    // Resolve icon node — string → Icon registry lookup, otherwise as-is.
    let iconNode: ReactNode = null;
    if (icon !== undefined && icon !== null) {
      if (typeof icon === "string") {
        iconNode = <Icon name={icon as IconName} size={16} />;
      } else {
        iconNode = icon;
      }
    }

    const baseStyle: CSSProperties = {
      display: "inline-flex",
      alignItems: "flex-start",
      justifyContent: "center",
      gap: "var(--spacing-xxs)",
      // py:6 horizontal:0 — 6px is not in the spacing token table but is
      // implied by the Figma frame; we approximate via padding shorthand
      // using the closest token. The 6px value comes from Figma directly
      // and is unavoidable for visual fidelity. Use --spacing-xxs (4px) +
      // 2px? — instead we use a calc on tokens to stay token-driven.
      padding: "calc(var(--spacing-xxs) + 2px) 0",
      width: "94px",
      background: "transparent",
      border: "none",
      borderTop: isFocused
        ? "2px solid var(--border-secondary)"
        : "1px solid var(--border-default)",
      cursor: "pointer",
      color: isFocused ? "var(--text-secondary)" : "var(--text-light-grey)",
      fontFamily: "var(--font-family-sans)",
      fontSize: "var(--font-size-13)",
      lineHeight: "var(--line-height-16)",
      fontWeight: "var(--font-weight-bold)",
      whiteSpace: "nowrap",
      ...style,
    };

    return (
      <button
        ref={ref}
        type={type}
        role={role}
        aria-selected={isFocused}
        data-chart-tab-state={effectiveState}
        className={className}
        style={baseStyle}
        onClick={onClick}
        {...rest}
      >
        {iconNode}
        <span>{children}</span>
      </button>
    );
  }
);
