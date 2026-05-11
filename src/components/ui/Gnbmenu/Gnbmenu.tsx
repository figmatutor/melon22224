import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Tab } from "../Tab/Tab";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * Single GNB navigation item.
 *
 * Each item is rendered as a `<Tab size="lg">` so the headline-styled
 * label, focus underline, and hover-accent treatment stay in lock step
 * with the existing Tab system. Icons are not used at this size.
 */
export interface GnbmenuItem {
  /** Stable id used for selection state and as React key. */
  id: string;
  /** Visible label. Mirrors the Figma "Tab/Tab-lg" Labled string. */
  label: ReactNode;
  /**
   * Optional href. When provided, the GNB invokes `onNavigate` with this
   * value on click — letting the consumer integrate with their own
   * router. Visually the tab still renders as a button.
   */
  href?: string;
  /** Optional disabled flag. Defaults to `false`. */
  disabled?: boolean;
}

export interface GnbmenuProps
  extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  /**
   * Tabs rendered in the left-aligned primary group.
   *
   * The Figma design shows nine items in this slot, but the component
   * is content-agnostic — any number is accepted and the consumer is
   * responsible for keeping the layout from wrapping.
   */
  items: GnbmenuItem[];
  /**
   * Optional trailing item rendered flush to the right edge (the Figma
   * frame separates this slot via `justify-content: space-between`).
   * Use this for a secondary action such as a "more"/utility tab.
   */
  trailingItem?: GnbmenuItem;
  /**
   * Currently selected item id. The matching tab renders in the
   * `focused` visual state (accent underline).
   */
  selectedId?: string;
  /**
   * Fired when a tab is activated. Receives the item id and the
   * underlying click event so the consumer can route or run analytics.
   */
  onSelect?: (id: string, event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Optional href-based navigation hook. When an item has `href` set
   * and this callback is provided, it is invoked alongside `onSelect`.
   */
  onNavigate?: (href: string, id: string) => void;
  /**
   * Whether to render the bottom divider matching the Figma frame.
   * Defaults to `true`.
   */
  withBottomBorder?: boolean;
}

/* ------------------------------------------------------------------ */
/* Styles (token-driven)                                               */
/* ------------------------------------------------------------------ */

const wrapperBaseStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  background: "transparent",
};

const wrapperBorderedStyle: CSSProperties = {
  borderBottom: "1px solid var(--border-default)",
};

const primaryGroupStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  flex: "1 1 auto",
  // Figma frame uses gap: 10px between tabs — no exact token; substitute
  // --spacing-sm (12px). Each Tab already has horizontal padding so the
  // visual rhythm reads as the Figma source. Reported as approximation.
  gap: "var(--spacing-sm)",
};

const trailingGroupStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * Horizontal global navigation bar matching the Figma `Gnbmenu`
 * frame (node 31:26337).
 *
 * Composes the existing `<Tab size="lg">` primitive — the "Tab/Tab-lg"
 * Figma component is the same headline-style trigger used inside this
 * GNB row, so this component does not redefine typography or color
 * tokens. Items are split into a left-aligned primary group and an
 * optional trailing item (matching the Figma `space-between` layout).
 */
export const Gnbmenu = forwardRef<HTMLElement, GnbmenuProps>(function Gnbmenu(
  {
    items,
    trailingItem,
    selectedId,
    onSelect,
    onNavigate,
    withBottomBorder = true,
    className,
    style,
    ...rest
  },
  ref
) {
  const wrapperStyle: CSSProperties = {
    ...wrapperBaseStyle,
    ...(withBottomBorder ? wrapperBorderedStyle : null),
    ...style,
  };

  const renderItem = (item: GnbmenuItem) => {
    const isSelected = item.id === selectedId;

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (item.disabled) return;
      onSelect?.(item.id, event);
      if (item.href) {
        onNavigate?.(item.href, item.id);
      }
    };

    return (
      <Tab
        key={item.id}
        size="lg"
        selected={isSelected}
        disabled={item.disabled}
        onClick={handleClick}
        data-gnb-item={item.id}
        style={{ minWidth: "85px" }}
      >
        {item.label}
      </Tab>
    );
  };

  return (
    <nav
      ref={ref}
      className={className}
      style={wrapperStyle}
      data-component="gnbmenu"
      aria-label={rest["aria-label"] ?? "주요 메뉴"}
      {...rest}
    >
      <div role="tablist" style={primaryGroupStyle}>
        {items.map(renderItem)}
      </div>
      {trailingItem ? (
        <div style={trailingGroupStyle}>{renderItem(trailingItem)}</div>
      ) : null}
    </nav>
  );
});
