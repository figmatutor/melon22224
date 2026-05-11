import type { ImgHTMLAttributes } from "react";
import melonLogoSrc from "./melon-logo.png";

/**
 * Predefined logo sizes (height in px). Width auto-scales to preserve the
 * canonical 130:36 (≈ 3.611) aspect ratio from the Figma source.
 */
const SIZE_MAP = {
  sm: 24,
  md: 36,
  lg: 48,
} as const;

export type LogoSize = keyof typeof SIZE_MAP;

export interface LogoProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "height"> {
  /**
   * Visual size preset. Maps to a fixed height in pixels:
   * - `sm` = 24px
   * - `md` = 36px (Figma default)
   * - `lg` = 48px
   *
   * Defaults to `md`.
   */
  size?: LogoSize;
  /**
   * Accessible label. When provided the logo is announced to assistive
   * technology with this string. When omitted the logo is treated as
   * decorative (`aria-hidden`, empty alt) — useful when the logo sits next
   * to a visible brand wordmark in text.
   */
  title?: string;
}

/**
 * Melon brand wordmark logo.
 *
 * The logo asset is the official Melon wordmark exported from the design
 * source — it is not redrawn in code and its colour cannot be retinted via
 * `currentColor`. Additional colour variants (mono-light / mono-dark) require
 * separate brand-approved assets and are intentionally not included here.
 *
 *     <Logo />                    // decorative, default size
 *     <Logo size="lg" />          // large
 *     <Logo title="Melon home" /> // labelled (e.g. inside a link)
 */
export function Logo({ size = "md", title, className, ...rest }: LogoProps) {
  const heightPx = SIZE_MAP[size];
  const isDecorative = title === undefined;

  return (
    <img
      src={melonLogoSrc}
      alt={isDecorative ? "" : title}
      role={isDecorative ? "presentation" : "img"}
      aria-hidden={isDecorative ? true : undefined}
      height={heightPx}
      className={className}
      data-logo="melon"
      data-size={size}
      style={{
        height: `${heightPx}px`,
        width: "auto",
        display: "inline-block",
        ...rest.style,
      }}
      {...rest}
    />
  );
}
