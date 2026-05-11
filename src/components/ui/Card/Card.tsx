import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";

/* ---------------------------------------------------------------- */
/* Public types                                                      */
/* ---------------------------------------------------------------- */

/**
 * Card visual variant.
 *
 * Mirrors the two card families on Figma node `50:12357`:
 *
 * | variant   | image area  | label placement                         |
 * | --------- | ----------- | --------------------------------------- |
 * | compact   | 156×156 sq. | overlaid on the image (dim caption bar) |
 * | detailed  | exposed     | rendered below / beside the image       |
 *
 * - `compact`  matches Figma `CompactCard`  (50:12503).
 * - `detailed` matches Figma `DetailedCard` (50:12502 / 2116:3450).
 */
export type CardVariant = "compact" | "detailed";

/**
 * Layout for the `detailed` variant only.
 *
 * | layout      | image (W×H) | gutter | direction              |
 * | ----------- | ----------- | ------ | ---------------------- |
 * | vertical    | 223×148     | 6px    | image on top / text under |
 * | horizontal  | 110×73      | 12px   | image on the left      |
 *
 * `compact` cards ignore this prop (they are always 156×156).
 */
export type CardLayout = "vertical" | "horizontal";

/* ---------------------------------------------------------------- */
/* Card props                                                        */
/* ---------------------------------------------------------------- */

export interface CardProps
  extends Omit<HTMLAttributes<HTMLElement>, "title" | "onClick"> {
  /**
   * Card family. Defaults to `detailed`.
   */
  variant?: CardVariant;
  /**
   * Layout direction for the `detailed` variant. Ignored when
   * `variant === "compact"`. Defaults to `vertical`.
   */
  layout?: CardLayout;
  /**
   * Image URL.
   */
  imageSrc?: string;
  /**
   * Alt text. Defaults to an empty string (decorative image).
   */
  imageAlt?: string;
  /**
   * Title text. On `detailed` cards this is the bold black headline;
   * on `compact` cards this is the first line inside the dim overlay.
   */
  title?: ReactNode;
  /**
   * Subtitle. On `detailed` cards this is the grey line under the
   * title; on `compact` cards this is the second line of the overlay
   * caption (e.g. artist name).
   */
  subtitle?: ReactNode;
  /**
   * Optional meta tag (e.g. "멜론TV"). Rendered as the green
   * caption-style label. Detailed-vertical: under the subtitle.
   * Detailed-horizontal: pushed to the right edge of the row.
   * Ignored on `compact` cards.
   */
  meta?: ReactNode;
  /**
   * Optional action node (typically a `<Button>`). Rendered to the
   * right of the text on detailed-horizontal cards. Ignored on
   * `compact` cards (which use the play overlay instead).
   */
  action?: ReactNode;
  /**
   * Show the play-overlay on `compact` cards. When true the dim
   * caption fills the whole tile and a circular play badge sits in
   * the bottom-right corner — matching the Figma "default" state of
   * `CompactCard`. Ignored on `detailed` cards.
   */
  showPlayOverlay?: boolean;
  /**
   * If provided, the card becomes a clickable surface — it gains
   * `role="link"` (or `role="button"`), keyboard handling, and the
   * click handler fires for both mouse + Enter / Space.
   */
  onSelect?: (
    event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>
  ) => void;
  /**
   * Optional href. When set together with `onSelect` the card still
   * uses `onSelect`; this attribute is forwarded as `data-href` for
   * consumers that wrap the card in a router link.
   */
  href?: string;
}

/* ---------------------------------------------------------------- */
/* Internal metrics                                                  */
/* ---------------------------------------------------------------- */

const COMPACT_SIZE = "156px";
const DETAILED_VERTICAL_IMAGE = { width: "223px", height: "148px" } as const;
const DETAILED_HORIZONTAL_IMAGE = { width: "110px", height: "73px" } as const;
const DETAILED_HORIZONTAL_WIDTH = "340px";
const COMPACT_PLAY_SIZE = "37px";

/* ---------------------------------------------------------------- */
/* Component                                                         */
/* ---------------------------------------------------------------- */

/**
 * Card — content card surface used across the Melon app for
 * playlists, artist tiles and TV teasers. Implements both Figma
 * families on node `50:12357`:
 *
 *   - `compact`  (156×156 with overlay caption)
 *   - `detailed` (vertical or horizontal with text below / beside)
 *
 * Hover / focus visuals are wired purely in CSS (the Figma "hover"
 * and "focus" variants are interaction states, not props):
 *
 *   - compact: hovering shifts the dim overlay from full-cover to a
 *     30px caption bar at the bottom.
 *   - detailed: focus underlines the title (matches Figma `focus`).
 *
 * The component never renders its own button. Pass a `<Button>` via
 * the `action` prop, or wire `onSelect` to make the whole card a
 * keyboard-accessible link / button.
 */
export function Card({
  variant = "detailed",
  layout = "vertical",
  imageSrc,
  imageAlt = "",
  title,
  subtitle,
  meta,
  action,
  showPlayOverlay = false,
  onSelect,
  href,
  className,
  style: styleOverride,
  onKeyDown,
  ...rest
}: CardProps) {
  const interactive = typeof onSelect === "function";
  const role =
    rest.role ?? (interactive ? (href ? "link" : "button") : undefined);
  const tabIndex = rest.tabIndex ?? (interactive ? 0 : undefined);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (onSelect) onSelect(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (onKeyDown) onKeyDown(event);
    if (!interactive) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect?.(event);
    }
  };

  /* -------------------------------------------------------------- */
  /* Compact                                                        */
  /* -------------------------------------------------------------- */
  if (variant === "compact") {
    const rootStyle: CSSProperties = {
      position: "relative",
      width: COMPACT_SIZE,
      height: COMPACT_SIZE,
      overflow: "hidden",
      boxSizing: "border-box",
      border: "1px solid var(--primitive-black-10)",
      backgroundColor: "var(--surface-light-grey)",
      cursor: interactive ? "pointer" : undefined,
      ...styleOverride,
    };

    const imgStyle: CSSProperties = {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    };

    // showPlayOverlay = true → dim covers the whole tile and a circular
    // play badge sits bottom-right. Matches Figma `default` state.
    // showPlayOverlay = false → caption strip 30px tall pinned to the
    // bottom (the Figma "hover" state but rendered always).
    const dimFull: CSSProperties = {
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "var(--primitive-black-80)",
      backdropFilter: "blur(2px)",
      WebkitBackdropFilter: "blur(2px)",
      color: "var(--text-primary-white)",
      fontFamily: "var(--font-family-sans)",
      fontSize: "var(--font-size-12)",
      lineHeight: "18px",
      fontWeight: "var(--font-weight-regular)",
      textAlign: "center",
      whiteSpace: "nowrap",
      gap: 0,
      boxSizing: "border-box",
    };

    const dimBar: CSSProperties = {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: "30px",
      paddingTop: "var(--spacing-xs)",
      paddingLeft: "var(--spacing-xs)",
      paddingRight: "var(--spacing-xs)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      backgroundColor: "var(--primitive-black-80)",
      backdropFilter: "blur(2px)",
      WebkitBackdropFilter: "blur(2px)",
      color: "var(--text-primary-white)",
      fontFamily: "var(--font-family-sans)",
      fontSize: "var(--font-size-12)",
      lineHeight: "18px",
      fontWeight: "var(--font-weight-regular)",
      textAlign: "center",
      whiteSpace: "nowrap",
      boxSizing: "border-box",
    };

    const playBadgeStyle: CSSProperties = {
      position: "absolute",
      right: "12px",
      bottom: "12px",
      width: COMPACT_PLAY_SIZE,
      height: COMPACT_PLAY_SIZE,
      borderRadius: "var(--radius-xl)",
      border: "1px solid var(--icon-white)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxSizing: "border-box",
      backgroundColor: "transparent",
    };

    const playTriangleStyle: CSSProperties = {
      width: 0,
      height: 0,
      borderTop: "7px solid transparent",
      borderBottom: "7px solid transparent",
      borderLeft: "11px solid var(--icon-white)",
      marginLeft: "3px",
    };

    return (
      <article
        {...rest}
        className={className}
        style={rootStyle}
        data-component="card"
        data-variant="compact"
        data-state={showPlayOverlay ? "default" : "hover"}
        data-href={href}
        role={role}
        tabIndex={tabIndex}
        onClick={interactive ? handleClick : undefined}
        onKeyDown={handleKeyDown}
      >
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} style={imgStyle} />
        ) : null}

        <div
          style={showPlayOverlay ? dimFull : dimBar}
          data-part={showPlayOverlay ? "dim-full" : "dim-bar"}
        >
          {title ? (
            <span data-part="title" style={{ display: "block" }}>
              {title}
            </span>
          ) : null}
          {subtitle ? (
            <span data-part="subtitle" style={{ display: "block" }}>
              {subtitle}
            </span>
          ) : null}
        </div>

        {showPlayOverlay ? (
          <div style={playBadgeStyle} data-part="play" aria-hidden="true">
            <span style={playTriangleStyle} />
          </div>
        ) : null}
      </article>
    );
  }

  /* -------------------------------------------------------------- */
  /* Detailed                                                       */
  /* -------------------------------------------------------------- */
  const isHorizontal = layout === "horizontal";

  const rootStyle: CSSProperties = isHorizontal
    ? {
        position: "relative",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "var(--spacing-sm)",
        paddingLeft: "var(--spacing-md)",
        paddingRight: "var(--spacing-md)",
        width: DETAILED_HORIZONTAL_WIDTH,
        boxSizing: "border-box",
        cursor: interactive ? "pointer" : undefined,
        ...styleOverride,
      }
    : {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "6px",
        boxSizing: "border-box",
        cursor: interactive ? "pointer" : undefined,
        ...styleOverride,
      };

  const imageBoxStyle: CSSProperties = isHorizontal
    ? {
        position: "relative",
        flexShrink: 0,
        width: DETAILED_HORIZONTAL_IMAGE.width,
        height: DETAILED_HORIZONTAL_IMAGE.height,
        overflow: "hidden",
        backgroundColor: "var(--surface-light-grey)",
      }
    : {
        position: "relative",
        flexShrink: 0,
        width: DETAILED_VERTICAL_IMAGE.width,
        height: DETAILED_VERTICAL_IMAGE.height,
        overflow: "hidden",
        backgroundColor: "var(--surface-light-grey)",
      };

  const imgStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };

  const titleStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-grey)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--spacing-md)",
    fontWeight: "var(--font-weight-bold)",
    letterSpacing: 0,
    whiteSpace: "nowrap",
    textDecoration: "inherit",
  };

  const subtitleStyle: CSSProperties = {
    margin: 0,
    color: "var(--text-light-grey)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--spacing-md)",
    fontWeight: "var(--font-weight-regular)",
    letterSpacing: 0,
    whiteSpace: "nowrap",
  };

  const metaStyle: CSSProperties = {
    margin: 0,
    color: "var(--surface-secondary)",
    fontFamily: "var(--font-family-sans)",
    fontSize: "11px",
    lineHeight: "18px",
    fontWeight: "var(--font-weight-regular)",
    letterSpacing: 0,
    whiteSpace: "nowrap",
  };

  if (isHorizontal) {
    return (
      <article
        {...rest}
        className={className}
        style={rootStyle}
        data-component="card"
        data-variant="detailed"
        data-layout="horizontal"
        data-href={href}
        role={role}
        tabIndex={tabIndex}
        onClick={interactive ? handleClick : undefined}
        onKeyDown={handleKeyDown}
      >
        <div style={imageBoxStyle} data-part="image">
          {imageSrc ? (
            <img src={imageSrc} alt={imageAlt} style={imgStyle} />
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            flex: "1 0 0",
            alignItems: "center",
            gap: "var(--spacing-sm)",
            minWidth: 0,
          }}
          data-part="label"
        >
          <div
            style={{
              display: "flex",
              flex: "1 0 0",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "2px",
              minWidth: 0,
            }}
          >
            {title ? (
              <p style={titleStyle} data-part="title">
                {title}
              </p>
            ) : null}
            {subtitle ? (
              <p style={subtitleStyle} data-part="subtitle">
                {subtitle}
              </p>
            ) : null}
          </div>

          {meta ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
              }}
              data-part="meta"
            >
              <span style={metaStyle}>{meta}</span>
            </div>
          ) : null}

          {action ? (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                flexShrink: 0,
              }}
              data-part="action"
            >
              {action}
            </div>
          ) : null}
        </div>
      </article>
    );
  }

  // Detailed — vertical
  return (
    <article
      {...rest}
      className={className}
      style={rootStyle}
      data-component="card"
      data-variant="detailed"
      data-layout="vertical"
      data-href={href}
      role={role}
      tabIndex={tabIndex}
      onClick={interactive ? handleClick : undefined}
      onKeyDown={handleKeyDown}
    >
      <div style={imageBoxStyle} data-part="image">
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} style={imgStyle} />
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "2px",
          width: "100%",
        }}
        data-part="label"
      >
        {title ? (
          <p style={titleStyle} data-part="title">
            {title}
          </p>
        ) : null}
        {subtitle ? (
          <p style={subtitleStyle} data-part="subtitle">
            {subtitle}
          </p>
        ) : null}
        {meta ? (
          <p style={metaStyle} data-part="meta">
            {meta}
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
    </article>
  );
}
