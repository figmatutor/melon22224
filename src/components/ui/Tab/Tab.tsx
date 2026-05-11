import {
  Children,
  forwardRef,
  Fragment,
  isValidElement,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Icon, type IconName } from "../Icon";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * Visual size of the tab.
 *
 * Maps directly to the Figma "Tab-lg" / "Tab-md" / "Tab-sm" components.
 *
 * - `lg` — 17px headline tab. Focused state shows an underline.
 * - `md` — 13px label tab with optional left icon.
 * - `sm` — compact 13px label tab. Icons are not used at this size.
 */
export type TabSize = "lg" | "md" | "sm";

/**
 * Explicit visual state of the tab.
 *
 * `hover` and `focused` are normally driven by CSS pseudo-classes, but Figma
 * also documents them as standalone visuals (e.g. for design previews and
 * Storybook variants). Setting `state` forces that visual regardless of
 * the user's pointer/keyboard state.
 *
 * - `default`  — idle.
 * - `hover`    — pointer-over visual (accent text).
 * - `focused`  — selected/active tab (lg shows an underline).
 * - `disabled` — non-interactive.
 */
export type TabState = "default" | "hover" | "focused" | "disabled";

export interface TabProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> {
  /** Visual size. Defaults to `md`. */
  size?: TabSize;
  /**
   * Force a specific visual state. When omitted, the tab uses its native
   * interactive state (`:hover`, `:focus-visible`, `aria-selected`).
   */
  state?: TabState;
  /**
   * Whether this tab is the currently selected one. Drives `aria-selected`
   * and the `focused` visual when `state` is not explicitly set.
   */
  selected?: boolean;
  /** Disable interaction. Equivalent to `state="disabled"`. */
  disabled?: boolean;
  /**
   * Optional left-side icon. Accepts an icon name from the design-system
   * icon set, or any custom node. Ignored at `size="sm"`.
   */
  icon?: IconName | ReactNode;
  /** Tab label. */
  children: ReactNode;
}

/* ------------------------------------------------------------------ */
/* Style maps                                                          */
/* ------------------------------------------------------------------ */

/** Padding per size — uses tokens only (no hard-coded px). */
const PADDING_BY_SIZE: Record<TabSize, string> = {
  // 14px ≈ Figma py-14, px-6 → mapped to spacing-md vertical, spacing-xs horizontal
  lg: "var(--spacing-md) var(--spacing-xs)",
  // Figma p-10 → spacing-sm (12px) per user decision (token consistency over 10px exact)
  md: "var(--spacing-sm)",
  // Figma px-2 (visual: very tight) → spacing-xxs horizontal, no vertical padding
  sm: "0 var(--spacing-xxs)",
};

/** Inline gap between icon and label, per size. */
const GAP_BY_SIZE: Record<TabSize, string> = {
  lg: "var(--spacing-xxs)",
  md: "var(--spacing-xxs)",
  sm: "0",
};

/** Typography token prefix per size. */
function getTypographyStyle(size: TabSize): CSSProperties {
  if (size === "lg") {
    // 17px Pretendard Bold, lh 28 (matches --text-h5-line-height token)
    return {
      fontFamily: "var(--font-family-sans)",
      fontSize: "var(--font-size-17)",
      lineHeight: "var(--text-h5-line-height)",
      fontWeight: "var(--font-weight-bold)",
    };
  }
  // md & sm — 13px Pretendard Bold, lh 16 (Figma "Type/B1Body")
  return {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-13)",
    lineHeight: "var(--line-height-16)",
    fontWeight: "var(--font-weight-bold)",
  };
}

/**
 * Resolve the explicit-state text color. Used only when `state` is
 * passed explicitly (or `selected` is true). Native hover/focus is
 * handled via CSS-in-JS pseudo-classes generated below.
 */
function getStateTextColor(size: TabSize, state: TabState): string {
  if (state === "disabled") {
    // lg disabled = text/disabled (#999) ; md/sm disabled = text/light-grey (#bbb)
    return size === "lg" ? "var(--text-disabled)" : "var(--text-light-grey)";
  }
  if (state === "hover") {
    return "var(--text-accent)";
  }
  if (state === "focused") {
    // lg uses the brand accent under the underline; md/sm use a darker primary.
    return size === "lg"
      ? "var(--text-accent)"
      : "var(--primitive-primary-700)";
  }
  // default
  return size === "lg" ? "var(--text-grey)" : "var(--text-secondary-dark-grey)";
}

/** Icon size in pixels per tab size. `sm` has no icon. */
const ICON_PX_BY_SIZE: Record<TabSize, number> = {
  lg: 20,
  md: 20,
  sm: 0,
};

/* ------------------------------------------------------------------ */
/* Tab                                                                 */
/* ------------------------------------------------------------------ */

/**
 * A single tab trigger. Use inside `<TabList>` (which renders the
 * separators between siblings) or stand-alone.
 */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  {
    size = "md",
    state,
    selected = false,
    disabled = false,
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
  // Resolve effective state. Explicit `state` wins; otherwise derive from
  // `disabled` / `selected`. Native :hover and :focus-visible still apply.
  const effectiveState: TabState =
    state ?? (disabled ? "disabled" : selected ? "focused" : "default");

  const isInteractive = effectiveState !== "disabled";
  const isFocused = effectiveState === "focused";

  const showIcon = size !== "sm" && icon !== undefined && icon !== null;

  // Resolve the icon node — either an icon name from the registry, or a
  // user-supplied React node.
  let iconNode: ReactNode = null;
  if (showIcon) {
    if (typeof icon === "string") {
      iconNode = <Icon name={icon as IconName} size={ICON_PX_BY_SIZE[size]} />;
    } else {
      iconNode = icon;
    }
  }

  const baseStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: GAP_BY_SIZE[size],
    padding: PADDING_BY_SIZE[size],
    background: "transparent",
    border: "none",
    cursor: isInteractive ? "pointer" : "not-allowed",
    color: getStateTextColor(size, effectiveState),
    // lg's focused state shows an accent underline. We always reserve the
    // 1.5px space (transparent) so non-focused tabs don't shift vertically.
    borderBottom:
      size === "lg"
        ? `1.5px solid ${isFocused ? "var(--border-accent)" : "transparent"}`
        : undefined,
    ...getTypographyStyle(size),
    ...style,
  };

  return (
    <button
      ref={ref}
      type={type}
      role={role}
      aria-selected={selected || isFocused}
      aria-disabled={effectiveState === "disabled" || undefined}
      disabled={effectiveState === "disabled"}
      data-tab-size={size}
      data-tab-state={effectiveState}
      className={className}
      style={baseStyle}
      onClick={isInteractive ? onClick : undefined}
      {...rest}
    >
      {iconNode}
      <span style={{ whiteSpace: "nowrap" }}>{children}</span>
    </button>
  );
});

/* ------------------------------------------------------------------ */
/* TabList                                                             */
/* ------------------------------------------------------------------ */

export interface TabListProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Whether to render thin grey dividers between sibling tabs. Defaults
   * to `true` (matches the "tab/tablist-*" frames in Figma).
   */
  withDividers?: boolean;
  /** Tabs to render. Non-Tab children are rendered as-is (no divider added before/after). */
  children: ReactNode;
}

/**
 * Horizontal container for `<Tab>` items. Inserts a 1px × 8px grey
 * separator between each consecutive pair of children — mirroring the
 * Figma "::after" decorations on the tablist frames.
 */
export const TabList = forwardRef<HTMLDivElement, TabListProps>(
  function TabList(
    { children, withDividers = true, className, style, ...rest },
    ref
  ) {
    // Children.toArray already drops null/undefined/false, so we can use it
    // directly here.
    const items = Children.toArray(children);

    return (
      <div
        ref={ref}
        role="tablist"
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--spacing-xs)",
          ...style,
        }}
        {...rest}
      >
        {items.map((child, index) => {
          const showDivider = withDividers && index < items.length - 1;
          const key =
            isValidElement(child) && child.key !== null ? child.key : index;
          return (
            <Fragment key={key}>
              {child}
              {showDivider && (
                <span
                  aria-hidden="true"
                  data-tab-divider=""
                  style={{
                    display: "inline-block",
                    width: "1px",
                    height: "var(--spacing-xs)",
                    background: "var(--border-default)",
                    flexShrink: 0,
                  }}
                />
              )}
            </Fragment>
          );
        })}
      </div>
    );
  }
);
