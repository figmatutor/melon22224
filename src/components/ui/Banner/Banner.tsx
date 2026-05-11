import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

/* ---------------------------------------------------------------- */
/* Public types                                                      */
/* ---------------------------------------------------------------- */

/**
 * Layout orientation of the Banner.
 *
 * Mirrors the Figma variant set on node `50:12922`:
 *
 * | orientation | size (W×H) | Figma node | content layout                |
 * | ----------- | ---------- | ---------- | ----------------------------- |
 * | vertical    | 236×315    | 50:12921   | image with dark caption strip |
 * | horizontal  | 280×188    | 50:12920   | image-only                    |
 *
 * Sizes are *defaults*. The component stretches to its container when
 * `fullWidth` is set, and consumers can override `width`/`height` via
 * style.
 */
export type BannerOrientation = "vertical" | "horizontal";

/* ---------------------------------------------------------------- */
/* Banner props                                                      */
/* ---------------------------------------------------------------- */

export interface BannerProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /**
   * Layout orientation. Defaults to `vertical`.
   */
  orientation?: BannerOrientation;
  /**
   * URL of the background image.
   */
  imageSrc?: string;
  /**
   * Alt text for the background image. Defaults to an empty string,
   * which marks the image as decorative.
   */
  imageAlt?: string;
  /**
   * Eyebrow / kicker label rendered above the title in the caption
   * strip (vertical orientation only).
   */
  eyebrow?: ReactNode;
  /**
   * Headline shown in the caption strip (vertical orientation only).
   */
  title?: ReactNode;
  /**
   * Supporting copy under the title (vertical orientation only).
   */
  description?: ReactNode;
  /**
   * Optional action node rendered inside the banner. Pass a `<Button>`
   * (or any focusable element) — Banner does not render a button of
   * its own. Action area sits below the description in vertical
   * orientation, or absolutely centered in horizontal orientation.
   */
  action?: ReactNode;
  /**
   * Stretch the banner to its container width. Height stays at the
   * orientation default unless `style.height` overrides it.
   */
  fullWidth?: boolean;
}

/* ---------------------------------------------------------------- */
/* Internal token tables                                             */
/* ---------------------------------------------------------------- */

interface OrientationMetrics {
  width: string;
  height: string;
}

const ORIENTATION_METRICS: Record<BannerOrientation, OrientationMetrics> = {
  vertical: {
    width: "236px",
    height: "315px",
  },
  horizontal: {
    width: "280px",
    height: "188px",
  },
};

/* ---------------------------------------------------------------- */
/* Component                                                         */
/* ---------------------------------------------------------------- */

/**
 * Banner — image-led promo / event surface used on home and category
 * pages. Implements both Figma variants from node `50:12922`:
 *
 *   - `vertical`   — image with a dark caption strip at the bottom
 *                    (Green/800 background, Yellow/400 eyebrow,
 *                    white title, 60% white description).
 *   - `horizontal` — image-only block, optionally hosting an `action`.
 *
 * Renders as `<section role="region">` so screen readers can navigate
 * by landmark. When the banner is purely promotional and you do not
 * want it to appear as a landmark, pass `aria-label={undefined}` and
 * `role="presentation"`.
 */
export function Banner({
  orientation = "vertical",
  imageSrc,
  imageAlt = "",
  eyebrow,
  title,
  description,
  action,
  fullWidth = false,
  className,
  style: styleOverride,
  ...rest
}: BannerProps) {
  const metrics = ORIENTATION_METRICS[orientation];

  const rootStyle: CSSProperties = {
    position: "relative",
    width: fullWidth ? "100%" : metrics.width,
    height: metrics.height,
    overflow: "hidden",
    borderRadius: "var(--radius-sm)",
    backgroundColor: "var(--surface-light-grey)",
    boxSizing: "border-box",
    ...styleOverride,
  };

  const imageStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };

  // Caption strip — vertical orientation only. Mirrors Figma node 50:12464:
  //   - bg:           Green/800 with 2px backdrop blur
  //   - height:       90px
  //   - padding:      pl 16, py 8 (left-anchored)
  //   - eyebrow:      Pretendard Bold 12 / lh 16, Yellow/400
  //   - title:        Pretendard Bold 17 / lh 28, white
  //   - description:  Pretendard Regular 13 / lh 16, white 60%
  const hasCaption =
    orientation === "vertical" && (eyebrow || title || description || action);

  const captionStyle: CSSProperties = {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    rowGap: "var(--spacing-xxs)",
    height: "90px",
    paddingLeft: "var(--spacing-md)",
    paddingRight: "var(--spacing-md)",
    paddingTop: "var(--spacing-xs)",
    paddingBottom: "var(--spacing-xs)",
    boxSizing: "border-box",
    backgroundColor: "var(--primitive-green-800)",
    backdropFilter: "blur(2px)",
    WebkitBackdropFilter: "blur(2px)",
  };

  const eyebrowStyle: CSSProperties = {
    margin: 0,
    color: "var(--primitive-yellow-400)",
    fontFamily: "var(--text-pretendard-bold-font-family)",
    fontSize: "var(--text-pretendard-bold-font-size)",
    lineHeight: "var(--spacing-md)",
    fontWeight: "var(--text-pretendard-bold-font-weight)",
    letterSpacing: 0,
    whiteSpace: "nowrap",
  };

  const titleStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-primary-white)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-17)",
    lineHeight: "28px",
    fontWeight: "var(--font-weight-bold)",
    letterSpacing: 0,
    whiteSpace: "nowrap",
  };

  const descriptionStyle: CSSProperties = {
    margin: 0,
    color: "var(--primitive-white-60)",
    fontFamily: "var(--text-pretendard-regular-font-family)",
    fontSize: "var(--font-size-13)",
    lineHeight: "var(--spacing-md)",
    fontWeight: "var(--text-pretendard-regular-font-weight)",
    letterSpacing: 0,
    whiteSpace: "nowrap",
  };

  // Horizontal orientation has no caption strip; an action (if any)
  // floats centered near the bottom of the image.
  const horizontalActionStyle: CSSProperties = {
    position: "absolute",
    left: "50%",
    bottom: "var(--spacing-md)",
    transform: "translateX(-50%)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <section
      {...rest}
      className={className}
      style={rootStyle}
      data-component="banner"
      data-orientation={orientation}
      role={rest.role ?? "region"}
    >
      {imageSrc ? (
        <img src={imageSrc} alt={imageAlt} style={imageStyle} />
      ) : null}

      {hasCaption ? (
        <div style={captionStyle} data-part="caption">
          {eyebrow ? (
            <p style={eyebrowStyle} data-part="eyebrow">
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <p style={titleStyle} data-part="title">
              {title}
            </p>
          ) : null}
          {description ? (
            <p style={descriptionStyle} data-part="description">
              {description}
            </p>
          ) : null}
          {action ? (
            <div
              style={{
                marginTop: "var(--spacing-xxs)",
                display: "inline-flex",
              }}
              data-part="action"
            >
              {action}
            </div>
          ) : null}
        </div>
      ) : null}

      {orientation === "horizontal" && action ? (
        <div style={horizontalActionStyle} data-part="action">
          {action}
        </div>
      ) : null}
    </section>
  );
}
