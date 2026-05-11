import type { SVGAttributes } from "react";
import { icons, type IconName } from "./icons";

export type { IconName } from "./icons";

export interface IconProps
  extends Omit<SVGAttributes<SVGSVGElement>, "children" | "color"> {
  /**
   * Name of the icon to render. Must be a key registered in `icons.tsx`.
   * If unknown, the component renders nothing (returns `null`).
   */
  name: IconName;
  /**
   * Edge length in pixels. The icon is always square. Defaults to 24
   * (the canonical size in Figma).
   */
  size?: number;
  /**
   * Accessible label. When provided the icon is announced as an image with
   * a `<title>` element. When omitted the icon is treated as decorative
   * (`aria-hidden="true"`) and excluded from the accessibility tree.
   */
  title?: string;
}

/**
 * Renders an icon from the design-system icon set.
 *
 * Color is inherited from the surrounding `color` CSS property. Apply a
 * design token on the parent to theme the icon, e.g.:
 *
 *     <span style={{ color: "var(--icon-accent)" }}>
 *       <Icon name="search" />
 *     </span>
 */
export function Icon({
  name,
  size = 24,
  title,
  className,
  ...rest
}: IconProps) {
  const render = icons[name];
  if (!render) {
    return null;
  }

  const isDecorative = title === undefined;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role={isDecorative ? "presentation" : "img"}
      aria-hidden={isDecorative ? true : undefined}
      aria-label={isDecorative ? undefined : title}
      focusable="false"
      className={className}
      data-icon={name}
      {...rest}
    >
      {!isDecorative && <title>{title}</title>}
      {render()}
    </svg>
  );
}
