import { forwardRef, type HTMLAttributes } from "react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface ChartElementThumbProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /**
   * Album cover image source. When omitted, a placeholder square is
   * rendered using design-system surface tokens.
   */
  src?: string;
  /** Accessible alt text. Required when `src` is set; ignored otherwise. */
  alt?: string;
  /** Edge length in pixels. Defaults to 48 (the canonical Figma size). */
  size?: number;
}

/* ------------------------------------------------------------------ */
/* ChartElementThumb                                                   */
/* ------------------------------------------------------------------ */

/**
 * Square album thumbnail used inside a chart row. Renders the supplied
 * cover image, or a token-coloured placeholder when no `src` is given.
 *
 * Maps directly to the Figma "ChartElement/Thumb" component.
 */
export const ChartElementThumb = forwardRef<
  HTMLDivElement,
  ChartElementThumbProps
>(function ChartElementThumb(
  { src, alt = "", size = 48, className, style, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      data-chart-thumb=""
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        width: `${size}px`,
        height: `${size}px`,
        flexShrink: 0,
        background: src ? undefined : "var(--surface-grey)",
        border: "1px solid var(--primitive-black-10)",
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        // Empty placeholder. The grey background above is enough; we keep
        // the inner span so the DOM shape is stable for tests.
        <span
          aria-hidden="true"
          data-chart-thumb-placeholder=""
          style={{
            position: "absolute",
            inset: 0,
            display: "block",
          }}
        />
      )}
    </div>
  );
});
