import type { HTMLAttributes } from "react";

/**
 * Visual state of a single dot inside `<Slider />`.
 *
 * - `default`  — light-grey outline. Inactive / upcoming step.
 * - `focused`  — dark-grey outline. The currently active step.
 * - `paused`   — light-grey outline + small pause line in the center.
 *                Used as the trailing "stop" marker (last dot by default).
 */
export type SlideDotState = "default" | "focused" | "paused";

export interface SlideDotProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Visual state of this dot. */
  state?: SlideDotState;
  /** Edge length in pixels. Defaults to 10 — the canonical Figma size. */
  size?: number;
}

/**
 * A single 10×10 dot used as a building block for `<Slider />`.
 *
 * Rendered as inline SVG so colors come from design tokens
 * (no raster assets, no hard-coded hex values).
 */
export function SlideDot({
  state = "default",
  size = 10,
  className,
  style,
  ...rest
}: SlideDotProps) {
  const isFocused = state === "focused";
  const isPaused = state === "paused";

  // Dot border color follows the design tokens for icon greys.
  const borderColor = isFocused ? "var(--icon-grey)" : "var(--icon-light-grey)";

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        width: size,
        height: size,
        ...style,
      }}
      data-slide-dot-state={state}
      {...rest}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 10 10"
        role="presentation"
        aria-hidden="true"
        focusable="false"
      >
        {/* Outer circle (border) */}
        <circle
          cx="5"
          cy="5"
          r="4.5"
          fill="var(--surface-white)"
          stroke={borderColor}
          strokeWidth="1"
        />
        {/* Pause indicator: a short vertical line in the middle */}
        {isPaused && (
          <line
            x1="5"
            y1="3"
            x2="5"
            y2="7"
            stroke="var(--icon-grey)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        )}
      </svg>
    </span>
  );
}

export interface SliderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /**
   * Zero-based index of the currently focused dot.
   * Values outside `[0, count - 1]` simply mean "no dot is focused"
   * (useful for empty states).
   *
   * Figma's `active=1..4` maps to `activeIndex={0..3}`.
   */
  activeIndex: number;
  /**
   * Number of dots in the slider. Defaults to 5 to match Figma.
   */
  count?: number;
  /**
   * When true (default), the trailing dot shows a "pause" indicator
   * to signal the end of the carousel — matching the Figma source.
   * Set to false for a plain dot-pagination look.
   */
  showPauseIndicator?: boolean;
  /**
   * Edge length of each dot in pixels. Defaults to 10.
   */
  dotSize?: number;
}

/**
 * Slide pagination indicator — a horizontal row of small dots.
 *
 * The dot at `activeIndex` is rendered in the `focused` state, the others
 * in `default`. When `showPauseIndicator` is true, the **last** dot is
 * rendered in the `paused` state (overrides default), unless it is the
 * focused dot.
 *
 *   <Slider activeIndex={0} />              // 5 dots, first focused
 *   <Slider activeIndex={2} count={7} />    // 7 dots, third focused
 *   <Slider activeIndex={1} showPauseIndicator={false} />
 */
export function Slider({
  activeIndex,
  count = 5,
  showPauseIndicator = true,
  dotSize = 10,
  className,
  style,
  ...rest
}: SliderProps) {
  const dots = Array.from({ length: count }, (_, index) => {
    const isFocused = index === activeIndex;
    const isLast = index === count - 1;

    let state: SlideDotState = "default";
    if (isFocused) {
      state = "focused";
    } else if (showPauseIndicator && isLast) {
      state = "paused";
    }

    return <SlideDot key={index} state={state} size={dotSize} />;
  });

  return (
    <div
      role="group"
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--spacing-xxs)",
        ...style,
      }}
      data-slider-active-index={activeIndex}
      data-slider-count={count}
      {...rest}
    >
      {dots}
    </div>
  );
}
