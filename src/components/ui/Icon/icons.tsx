/**
 * Icon set sourced from Figma node 2111:5743 (file rgRB04LobyH6xVCDv3ZdQ7).
 *
 * Each icon is a 24x24 outlined glyph rendered with `stroke="currentColor"`
 * (or `fill="currentColor"` where filled). Color is therefore controlled by
 * the parent's `color` CSS property — typically a design token such as
 * `var(--icon-default)` or `var(--icon-accent)`.
 *
 * The original Figma export references remote PNGs (7-day signed URLs) which
 * are unsuitable for production. Path data here is hand-traced from the Figma
 * screenshot to preserve the visual design while remaining themeable.
 */

import type { ReactElement } from "react";

export type IconRenderer = () => ReactElement;

/**
 * Stroke icons share these defaults; they map closely to the 1.5px
 * Iconoir-style strokes used in the Figma design.
 */
const STROKE_PROPS = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* Individual renderers — kept as plain function declarations so the
 * react-docgen-typescript pass used by Storybook does not treat keys with
 * hyphens as identifiers (it crashes on `"nav-arrow-left": () => ...`). */

const navArrowLeft: IconRenderer = () => (
  <polyline {...STROKE_PROPS} points="15,6 9,12 15,18" />
);

const navArrowRight: IconRenderer = () => (
  <polyline {...STROKE_PROPS} points="9,6 15,12 9,18" />
);

const shuffle: IconRenderer = () => (
  <g {...STROKE_PROPS}>
    <path d="M3 7h3.5l8 10H18" />
    <path d="M3 17h3.5l8 -10H18" />
    <polyline points="15.5,4.5 18,7 15.5,9.5" />
    <polyline points="15.5,14.5 18,17 15.5,19.5" />
  </g>
);

const ticket: IconRenderer = () => (
  <g {...STROKE_PROPS}>
    <path d="M3 9.5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v1a2 2 0 0 0 0 3v1a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2v-1a2 2 0 0 0 0 -3z" />
    <path d="M9 7.5v9" strokeDasharray="1.5 2" />
  </g>
);

const star: IconRenderer = () => (
  <polygon
    {...STROKE_PROPS}
    points="12,3 14.7,9 21,9.7 16.2,14 17.6,20.5 12,17.2 6.4,20.5 7.8,14 3,9.7 9.3,9"
  />
);

const search: IconRenderer = () => (
  <g {...STROKE_PROPS}>
    <circle cx="11" cy="11" r="6.5" />
    <line x1="16" y1="16" x2="20.5" y2="20.5" />
  </g>
);

const arrowUp: IconRenderer = () => (
  <g {...STROKE_PROPS}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="6,11 12,5 18,11" />
  </g>
);

/**
 * Public name → renderer map. Names are kebab-case to match the Figma node
 * names (e.g. `Icon/nav-arrow-left` → `"nav-arrow-left"`).
 */
export const icons: Record<string, IconRenderer> = {
  "nav-arrow-left": navArrowLeft,
  "nav-arrow-right": navArrowRight,
  shuffle,
  ticket,
  star,
  search,
  "arrow-up": arrowUp,
};

export type IconName =
  | "nav-arrow-left"
  | "nav-arrow-right"
  | "shuffle"
  | "ticket"
  | "star"
  | "search"
  | "arrow-up";

export const iconNames: IconName[] = [
  "nav-arrow-left",
  "nav-arrow-right",
  "shuffle",
  "ticket",
  "star",
  "search",
  "arrow-up",
];
