import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Logo } from "../Logo";
import { SearchBar, type SearchBarProps } from "../SearchBar";
import { Tab } from "../Tab/Tab";
import { Icon } from "../Icon";
import { Gnbmenu, type GnbmenuItem } from "../Gnbmenu/Gnbmenu";
import {
  DisplayKeyword,
  type DisplayKeywordProps,
} from "../DisplayKeyword/DisplayKeyword";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * Single util-menu tab item rendered in the top row of the navbar.
 *
 * The Figma frame shows up to five `Tab/Tab-md` items: one left-aligned
 * label slot and four right-aligned items (one with a leading icon, the
 * rest plain labels separated by 1px dividers).
 */
export interface NavbarUtilItem {
  /** Stable id used for selection state and as React key. */
  id: string;
  /** Visible label. */
  label: ReactNode;
  /**
   * Optional leading icon (renders only at the `md` Tab size). Accepts an
   * Icon name from the design-system icon set.
   */
  icon?: Parameters<typeof Icon>[0]["name"];
  /** Disable interaction. */
  disabled?: boolean;
}

export interface NavbarProps
  extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  /**
   * Optional left-aligned util tab (e.g. "Label" in the Figma source).
   */
  leadingUtilItem?: NavbarUtilItem;
  /**
   * Right-aligned util tabs. The first item shows in the brand-accent
   * color when its `id` matches `selectedUtilId`. Items are visually
   * separated by 1px grey dividers (matching the Figma `::after` decals).
   */
  trailingUtilItems?: NavbarUtilItem[];
  /**
   * Currently selected util item id (left or right). Sets the
   * brand-accent visual on the matching tab.
   */
  selectedUtilId?: string;
  /** Fired when a util item is clicked (and not disabled). */
  onUtilSelect?: (id: string, event: MouseEvent<HTMLButtonElement>) => void;

  /**
   * Props forwarded to the embedded `<SearchBar />`. Pass `value` /
   * `onChange` here for the controlled mode, or `onSubmit` for an
   * uncontrolled search experience.
   */
  searchBarProps?: SearchBarProps;
  /**
   * Trending-keyword block shown to the right of the search bar.
   * Pass `null` to hide the slot entirely.
   */
  trendingKeyword?: DisplayKeywordProps | null;

  /** GNB items rendered in the bottom row. */
  gnbItems: GnbmenuItem[];
  /** Optional trailing GNB item (right-aligned, e.g. "더보기"). */
  gnbTrailingItem?: GnbmenuItem;
  /** Currently selected GNB item id. */
  selectedGnbId?: string;
  /** Fired when a GNB item is clicked. */
  onGnbSelect?: (id: string, event: MouseEvent<HTMLButtonElement>) => void;

  /**
   * Width of the navbar surface. Defaults to `"100%"` so the navbar
   * stretches in its parent. The Figma frame is 1048px wide; pass that
   * value directly when matching the design exactly.
   */
  width?: CSSProperties["width"];
}

/* ------------------------------------------------------------------ */
/* Styles (token-driven)                                               */
/* ------------------------------------------------------------------ */

const surfaceStyle: CSSProperties = {
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  // Figma uses 5px between Container and GnbMenu — no exact token; use
  // --spacing-xxs (4px) which is the closest available token.
  gap: "var(--spacing-xxs)",
  alignItems: "stretch",
  paddingLeft: "var(--spacing-lg)",
  paddingRight: "var(--spacing-lg)",
  background: "var(--surface-white)",
};

const containerStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  // Figma: gap 26 — substituted with --spacing-xl (24px).
  gap: "var(--spacing-xl)",
  width: "100%",
};

const utilRowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
};

const utilGroupStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "var(--spacing-xs)",
};

const dividerStyle: CSSProperties = {
  display: "inline-block",
  width: "1px",
  height: "var(--spacing-xs)",
  background: "var(--border-default)",
  flexShrink: 0,
};

const middleRowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  // Figma gap 65 between (logo+search) and trending. No exact token —
  // use --spacing-3xl (40px) plus margin-left:auto on the trending block
  // so the trending stays right-anchored when the navbar stretches.
  gap: "var(--spacing-3xl)",
  width: "100%",
};

const brandGroupStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "var(--spacing-xl)",
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * Top app-bar matching the Figma `Navbar` frame (node 35:13955).
 *
 * Composes existing design-system primitives:
 * - `<Logo />` for the brand wordmark.
 * - `<SearchBar />` for the pill-shaped search input.
 * - `<DisplayKeyword />` for the trending-keyword teaser.
 * - `<Tab size="md">` for the util-menu items (left + right).
 * - `<Gnbmenu />` for the bottom global-nav row.
 *
 * Layout, color, and typography come exclusively from design tokens —
 * no raw hex values or hard-coded spacing literals are introduced here.
 */
export const Navbar = forwardRef<HTMLElement, NavbarProps>(function Navbar(
  {
    leadingUtilItem,
    trailingUtilItems = [],
    selectedUtilId,
    onUtilSelect,
    searchBarProps,
    trendingKeyword,
    gnbItems,
    gnbTrailingItem,
    selectedGnbId,
    onGnbSelect,
    width = "100%",
    className,
    style,
    ...rest
  },
  ref
) {
  const surface: CSSProperties = {
    ...surfaceStyle,
    width,
    ...style,
  };

  const handleUtilClick = (
    item: NavbarUtilItem,
    event: MouseEvent<HTMLButtonElement>
  ) => {
    if (item.disabled) return;
    onUtilSelect?.(item.id, event);
  };

  const renderUtilTab = (item: NavbarUtilItem) => {
    const isSelected = item.id === selectedUtilId;
    return (
      <Tab
        key={item.id}
        size="md"
        selected={isSelected}
        disabled={item.disabled}
        icon={item.icon}
        onClick={(event) => handleUtilClick(item, event)}
        data-navbar-util={item.id}
      >
        {item.label}
      </Tab>
    );
  };

  return (
    <header
      ref={ref}
      className={className}
      style={surface}
      data-component="navbar"
      aria-label={rest["aria-label"] ?? "사이트 헤더"}
      {...rest}
    >
      <div style={containerStyle}>
        {/* ---------- Util row ---------- */}
        <div style={utilRowStyle}>
          {leadingUtilItem ? (
            renderUtilTab(leadingUtilItem)
          ) : (
            // Empty placeholder preserves the space-between layout when
            // no leading util tab is supplied.
            <span aria-hidden="true" />
          )}
          {trailingUtilItems.length > 0 ? (
            <div style={utilGroupStyle}>
              {trailingUtilItems.map((item, index) => (
                <span
                  key={item.id}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "var(--spacing-xs)",
                  }}
                >
                  {index > 0 ? (
                    <span aria-hidden="true" style={dividerStyle} />
                  ) : null}
                  {renderUtilTab(item)}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* ---------- Brand + search + trending ---------- */}
        <div style={middleRowStyle}>
          <div style={brandGroupStyle}>
            <Logo title="멜론 홈" />
            <SearchBar {...searchBarProps} />
          </div>
          {trendingKeyword ? (
            <div style={{ marginLeft: "auto" }}>
              <DisplayKeyword {...trendingKeyword} />
            </div>
          ) : null}
        </div>
      </div>

      {/* ---------- GNB row ---------- */}
      <Gnbmenu
        items={gnbItems}
        trailingItem={gnbTrailingItem}
        selectedId={selectedGnbId}
        onSelect={onGnbSelect}
        withBottomBorder
      />
    </header>
  );
});
