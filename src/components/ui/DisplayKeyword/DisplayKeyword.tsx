import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * Direction of the rank-change indicator next to a trending keyword.
 *
 * - `up`   — green/red triangle pointing up (rank rose).
 * - `down` — triangle pointing down (rank fell).
 * - `same` — neutral dash (no change).
 * - `new`  — flagged as a brand-new entry (no rank delta number shown).
 *
 * The Figma source models this via the `WrapRank` row variant. We only
 * implement the visual deltas needed by the Navbar trending teaser; richer
 * rank-change UI lives in the chart-page components.
 */
export type DisplayKeywordTrend = "up" | "down" | "same" | "new";

export interface DisplayKeywordProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Section label rendered first (Figma copy: "인기 검색어"). Defaults to
   * the Korean trending-keyword caption used in the Navbar.
   */
  label?: string;
  /**
   * Current rank position. When provided, rendered in the brand-accent
   * color before the keyword (e.g. `4 LE SSERAFIM`).
   */
  rank?: number;
  /**
   * The trending keyword itself.
   */
  keyword: string;
  /**
   * Optional rank-change indicator. Pass an object with `direction` and
   * (when applicable) a `delta` number to render the small triangle and
   * delta value seen in the Figma `WrapRank` group. Pass `undefined` to
   * hide the indicator entirely.
   */
  trend?: {
    direction: DisplayKeywordTrend;
    /** Rank delta. Ignored when `direction === "new"`. */
    delta?: number;
  };
}

/* ------------------------------------------------------------------ */
/* Styles (token-driven)                                               */
/* ------------------------------------------------------------------ */

const wrapperStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
};

const labelStyle: CSSProperties = {
  flexShrink: 0,
  margin: 0,
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-12)",
  lineHeight: "var(--spacing-md)",
  fontWeight: "var(--font-weight-bold)",
  color: "var(--text-secondary-dark-grey)",
  whiteSpace: "nowrap",
};

const groupStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--spacing-xxs)",
  // Figma offsets the trending row from the label by 16px — exactly
  // matches `--spacing-md`.
  marginLeft: "var(--spacing-md)",
  overflow: "hidden",
};

const rankStyle: CSSProperties = {
  flexShrink: 0,
  margin: 0,
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-12)",
  lineHeight: "var(--spacing-md)",
  fontWeight: "var(--font-weight-bold)",
  color: "var(--text-accent)",
  whiteSpace: "nowrap",
};

const keywordStyle: CSSProperties = {
  flex: "1 1 auto",
  minWidth: 0,
  margin: 0,
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-12)",
  lineHeight: "var(--spacing-md)",
  fontWeight: "var(--font-weight-regular)",
  color: "var(--text-secondary-dark-grey)",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const trendGroupStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "1px",
  flexShrink: 0,
};

const trendDeltaStyle: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-10)",
  // Figma uses lh: 13 (no exact token) — substitute with the closest
  // available --line-height-14 to keep the visual rhythm.
  lineHeight: "var(--line-height-14)",
  fontWeight: "var(--font-weight-semibold)",
  whiteSpace: "nowrap",
};

/* ------------------------------------------------------------------ */
/* Trend indicator (token-driven SVG)                                  */
/* ------------------------------------------------------------------ */

interface TrendArrowProps {
  direction: DisplayKeywordTrend;
}

function TrendArrow({ direction }: TrendArrowProps) {
  if (direction === "new") {
    // No arrow for brand-new entries — the consumer can still render a
    // textual "NEW" badge by composing additional siblings.
    return null;
  }
  if (direction === "same") {
    // Neutral dash glyph — single horizontal stroke.
    return (
      <svg
        width="6"
        height="6"
        viewBox="0 0 6 6"
        aria-hidden="true"
        focusable="false"
        style={{ color: "var(--icon-grey)" }}
      >
        <line
          x1="1"
          y1="3"
          x2="5"
          y2="3"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const isUp = direction === "up";
  // Up = brand-accent (green), Down = error red — both via tokens.
  const color = isUp ? "var(--icon-success)" : "var(--icon-error)";
  // Triangle points: up triangle apex top-center; down triangle apex
  // bottom-center. Geometry mirrors the 6×6 Figma `Icon/up` glyph.
  const points = isUp ? "3,1 5.5,5 0.5,5" : "3,5 0.5,1 5.5,1";

  return (
    <svg
      width="6"
      height="6"
      viewBox="0 0 6 6"
      aria-hidden="true"
      focusable="false"
      style={{ color }}
    >
      <polygon points={points} fill="currentColor" />
    </svg>
  );
}

function getTrendDeltaColor(direction: DisplayKeywordTrend): string {
  if (direction === "up") return "var(--text-error)";
  if (direction === "down") return "var(--text-info-bright)";
  return "var(--text-grey)";
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * Trending-keyword teaser matching the Figma `DisplayKeyword` frame
 * (node 2128:778).
 *
 * Used inside the Navbar's middle row to surface the current top
 * trending keyword. The component is self-contained: it does not depend
 * on a parent layout system and uses tokens for every visual property.
 *
 *     <DisplayKeyword
 *       keyword="LE SSERAFIM (르세라핌)"
 *       rank={4}
 *       trend={{ direction: "up", delta: 8 }}
 *     />
 */
export const DisplayKeyword = forwardRef<HTMLDivElement, DisplayKeywordProps>(
  function DisplayKeyword(
    { label = "인기 검색어", rank, keyword, trend, className, style, ...rest },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={className}
        style={{ ...wrapperStyle, ...style }}
        data-component="display-keyword"
        {...rest}
      >
        <p style={labelStyle}>{label}</p>
        <div style={groupStyle} data-display-keyword-row="">
          {rank !== undefined ? <span style={rankStyle}>{rank}</span> : null}
          <span style={keywordStyle} title={keyword}>
            {keyword}
          </span>
          {trend ? (
            <span
              style={trendGroupStyle}
              data-display-keyword-trend={trend.direction}
            >
              <TrendArrow direction={trend.direction} />
              {trend.direction !== "new" && trend.delta !== undefined ? (
                <span
                  style={{
                    ...trendDeltaStyle,
                    color: getTrendDeltaColor(trend.direction),
                  }}
                >
                  {trend.delta}
                </span>
              ) : null}
            </span>
          ) : null}
        </div>
      </div>
    );
  }
);
