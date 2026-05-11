import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import { ChartElementThumb } from "../ChartElementThumb";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * Visual style of the row's background.
 *
 * - `white` — `--surface-white` background. Used for odd rows.
 * - `grey`  — `--surface-grey` background. Used for even rows.
 */
export type ChartElementRankStyle = "white" | "grey";

/**
 * Visual state of the row.
 *
 * - `default` — compact row, no thumbnail.
 * - `active`  — highlighted row with album thumbnail and slightly taller
 *   vertical padding (12px instead of 8px).
 */
export type ChartElementRankState = "default" | "active";

export interface ChartElementRankProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Numeric rank shown in italicised secondary green text. */
  rank: number;
  /** Song title. */
  song: string;
  /** Artist name. */
  artist: string;
  /**
   * Ranking change number (positive = up, negative = down, 0 = same).
   * Defaults to 0.
   */
  change?: number;
  /** Album cover image source. Used only when `state="active"`. */
  thumbSrc?: string;
  /** Background style. Defaults to `"white"`. */
  styleVariant?: ChartElementRankStyle;
  /** Row state. Defaults to `"default"`. */
  state?: ChartElementRankState;
}

/* ------------------------------------------------------------------ */
/* Sub-styles                                                          */
/* ------------------------------------------------------------------ */

const RANK_NUMBER_STYLE: CSSProperties = {
  fontFamily: "var(--font-family-sans)",
  fontWeight: "var(--font-weight-medium)",
  fontSize: "var(--font-size-16)",
  lineHeight: "var(--line-height-28)",
  color: "var(--text-secondary)",
  fontStyle: "italic",
  whiteSpace: "nowrap",
};

const CHANGE_STYLE: CSSProperties = {
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-10)",
  lineHeight: "var(--line-height-13)",
  fontWeight: "var(--font-weight-semibold)",
  color: "var(--primitive-grey-500)",
};

const SONG_STYLE: CSSProperties = {
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-12)",
  lineHeight: "var(--line-height-16)",
  fontWeight: "var(--font-weight-regular)",
  color: "var(--text-primary-black)",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const ARTIST_STYLE: CSSProperties = {
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-12)",
  lineHeight: "var(--line-height-16)",
  fontWeight: "var(--font-weight-regular)",
  color: "var(--text-light-grey)",
  whiteSpace: "nowrap",
};

/* ------------------------------------------------------------------ */
/* ChartElementRank                                                    */
/* ------------------------------------------------------------------ */

/**
 * One row in a chart list. Shows the rank number, ranking-change figure,
 * an optional album thumbnail (active state only), and the song / artist
 * pair.
 *
 * Maps directly to the Figma "ChartElement/Rank" component which
 * documents 4 visual variants: white-default, white-active,
 * grey-default, grey-active.
 */
export const ChartElementRank = forwardRef<
  HTMLDivElement,
  ChartElementRankProps
>(function ChartElementRank(
  {
    rank,
    song,
    artist,
    change = 0,
    thumbSrc,
    styleVariant = "white",
    state = "default",
    className,
    style,
    ...rest
  },
  ref
) {
  const isActive = state === "active";

  // Active rows get py:12, default rows p:8 (per Figma).
  const padding = isActive
    ? `var(--spacing-sm) var(--spacing-xs)`
    : `var(--spacing-xs)`;

  const background =
    styleVariant === "grey" ? "var(--surface-grey)" : "var(--surface-white)";

  // Up arrow (positive change), down arrow (negative), em-dash (zero).
  const changeIndicator = change > 0 ? "▲" : change < 0 ? "▼" : "-";
  const changeColor =
    change > 0
      ? "var(--text-error)"
      : change < 0
      ? "var(--text-info-bright)"
      : "var(--primitive-grey-500)";

  return (
    <div
      ref={ref}
      data-chart-rank=""
      data-chart-rank-state={state}
      data-chart-rank-style={styleVariant}
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-xs)",
        width: "100%",
        padding,
        background,
        borderBottom: "1px solid var(--border-default)",
        ...style,
      }}
      {...rest}
    >
      {/* Rank number — italic, secondary green */}
      <div
        data-chart-rank-number=""
        style={{
          width: "33px",
          flexShrink: 0,
          textAlign: "center",
        }}
      >
        <span style={RANK_NUMBER_STYLE}>{rank}</span>
      </div>

      {/* Ranking change indicator + count */}
      <div
        data-chart-rank-change=""
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--spacing-xxs)",
          flexShrink: 0,
        }}
      >
        <span
          aria-hidden="true"
          style={{ ...CHANGE_STYLE, color: changeColor }}
        >
          {changeIndicator}
        </span>
        <span style={CHANGE_STYLE}>{Math.abs(change)}</span>
      </div>

      {/* Active state: album thumbnail */}
      {isActive && (
        <ChartElementThumb
          src={thumbSrc}
          alt={`${song} album cover`}
          size={48}
        />
      )}

      {/* Song / artist info */}
      <div
        data-chart-rank-info=""
        style={{
          display: "flex",
          flexDirection: isActive ? "column" : "row",
          alignItems: isActive ? "flex-start" : "center",
          gap: isActive ? "var(--spacing-xxs)" : "var(--spacing-xxs)",
          flex: "1 0 0",
          minWidth: 0,
          paddingTop: "2px",
        }}
      >
        <span
          data-chart-rank-song=""
          style={{
            ...SONG_STYLE,
            // In default (single-line) view, cap song width so artist has room.
            maxWidth: isActive ? "100%" : "120px",
          }}
        >
          {song}
        </span>
        <span data-chart-rank-artist="" style={ARTIST_STYLE}>
          {artist}
        </span>
      </div>
    </div>
  );
});
