import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { ChartTab } from "../ChartTab";
import type { IconName } from "../Icon";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * Single tab descriptor used to compose a `ChartElementTab` group.
 */
export interface ChartElementTabItem {
  /** Stable id used for `active` matching and React keys. */
  id: string;
  /** Tab label content. */
  label: ReactNode;
  /**
   * Optional left-side icon. Accepts an icon name from the design-system
   * icon set, or any custom node.
   */
  icon?: IconName | ReactNode;
}

export interface ChartElementTabProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Tabs to render. Defaults to the Figma reference (TOP 100 / POP / 아티스트). */
  items?: ChartElementTabItem[];
  /** Id of the currently active tab. Defaults to the first item's id. */
  active?: string;
  /** Called when the user selects a different tab. */
  onChange?: (id: string) => void;
}

/* ------------------------------------------------------------------ */
/* Defaults                                                            */
/* ------------------------------------------------------------------ */

const DEFAULT_ITEMS: ChartElementTabItem[] = [
  { id: "top100", label: "TOP 100" },
  { id: "pop", label: "POP" },
  { id: "artist", label: "아티스트", icon: "star" },
];

/* ------------------------------------------------------------------ */
/* ChartElementTab                                                     */
/* ------------------------------------------------------------------ */

/**
 * Horizontal tab strip used at the top of a chart list. Composes three
 * (or more) `ChartTab` items side-by-side with a shared baseline border.
 *
 * Maps directly to the Figma "ChartElement/Tab" component which has three
 * documented active states (TOP 100 / POP / 아티스트). The component is
 * controlled — pass `active` and `onChange` to drive selection.
 */
export const ChartElementTab = forwardRef<HTMLDivElement, ChartElementTabProps>(
  function ChartElementTab(
    {
      items = DEFAULT_ITEMS,
      active,
      onChange,
      className,
      style,
      role = "tablist",
      ...rest
    },
    ref
  ) {
    const activeId = active ?? items[0]?.id;

    return (
      <div
        ref={ref}
        role={role}
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          width: "280px",
          ...style,
        }}
        {...rest}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <ChartTab
              key={item.id}
              state={isActive ? "focused" : "default"}
              icon={item.icon}
              onClick={() => onChange?.(item.id)}
              data-tab-id={item.id}
            >
              {item.label}
            </ChartTab>
          );
        })}
      </div>
    );
  }
);
