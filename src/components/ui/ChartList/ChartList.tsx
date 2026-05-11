import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { ChartElementTab, type ChartElementTabItem } from "../ChartElementTab";
import {
  ChartElementRank,
  type ChartElementRankState,
} from "../ChartElementRank";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * One chart entry. Supplied as the `items` prop on `<ChartList>`.
 *
 * Style alternation (`white` / `grey`) is computed automatically by the
 * list — callers do not need to set it per-item.
 */
export interface ChartListItem {
  /** Stable React key. Defaults to `rank` when omitted. */
  id?: string | number;
  /** 1-based rank position. */
  rank: number;
  /** Song title. */
  song: string;
  /** Artist name. */
  artist: string;
  /**
   * Ranking change number (positive = up, negative = down, 0 = no change).
   * Defaults to 0.
   */
  change?: number;
  /** Album cover image source. Used only when the row is in `active` state. */
  thumbSrc?: string;
  /**
   * Per-row state override. When omitted, only the first row is rendered
   * as `active` (matching the Figma reference).
   */
  state?: ChartElementRankState;
}

export interface ChartListProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Rows to render. Required. */
  items: ChartListItem[];
  /** Tabs shown above the list. Defaults to TOP 100 / POP / 아티스트. */
  tabs?: ChartElementTabItem[];
  /** Currently active tab id. Uncontrolled when omitted. */
  activeTab?: string;
  /** Called when the user changes tabs. */
  onTabChange?: (id: string) => void;
  /**
   * Empty-state node rendered when `items` is empty. Defaults to a small
   * grey label.
   */
  emptyState?: ReactNode;
}

/* ------------------------------------------------------------------ */
/* ChartList                                                           */
/* ------------------------------------------------------------------ */

/**
 * The full chart list panel: a tab strip on top and a stack of rank
 * rows below. Rows alternate between white and grey backgrounds; the
 * first row is rendered in the "active" state by default (showing an
 * album thumbnail).
 *
 * Maps to the Figma "ChartList" component (node 50:12084).
 */
export const ChartList = forwardRef<HTMLDivElement, ChartListProps>(
  function ChartList(
    {
      items,
      tabs,
      activeTab,
      onTabChange,
      emptyState,
      className,
      style,
      ...rest
    },
    ref
  ) {
    // Internal state for the tabs when the consumer doesn't pass `activeTab`.
    const [internalTab, setInternalTab] = useState<string | undefined>(
      undefined
    );
    const isControlled = activeTab !== undefined;
    const currentTab = isControlled ? activeTab : internalTab;

    const handleTabChange = (id: string) => {
      if (!isControlled) setInternalTab(id);
      onTabChange?.(id);
    };

    const hasItems = items.length > 0;

    return (
      <div
        ref={ref}
        data-chart-list=""
        className={className}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          width: "280px",
          background: "var(--surface-white)",
          border: "1px solid var(--border-default)",
          overflow: "hidden",
          ...style,
        }}
        {...rest}
      >
        <ChartElementTab
          items={tabs}
          active={currentTab}
          onChange={handleTabChange}
        />

        <div
          data-chart-list-rows=""
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            width: "100%",
          }}
        >
          {hasItems ? (
            items.map((item, index) => {
              const stylePerRow = index % 2 === 0 ? "white" : "grey";
              // Default behaviour: the first row is `active`, the rest are
              // `default`. Callers can override via `item.state`.
              const stateForRow: ChartElementRankState =
                item.state ?? (index === 0 ? "active" : "default");

              return (
                <ChartElementRank
                  key={item.id ?? item.rank}
                  rank={item.rank}
                  song={item.song}
                  artist={item.artist}
                  change={item.change ?? 0}
                  thumbSrc={item.thumbSrc}
                  styleVariant={stylePerRow}
                  state={stateForRow}
                />
              );
            })
          ) : (
            <div
              data-chart-list-empty=""
              style={{
                padding: "var(--spacing-md)",
                color: "var(--text-grey)",
                fontFamily: "var(--font-family-sans)",
                fontSize: "var(--font-size-12)",
                lineHeight: "var(--line-height-16)",
                textAlign: "center",
              }}
            >
              {emptyState ?? "표시할 항목이 없습니다."}
            </div>
          )}
        </div>
      </div>
    );
  }
);
