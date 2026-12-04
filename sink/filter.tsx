// Ported from vercel-labs/ui apps/docs/app/sink/tiles/bento/filter.tsx (Apache-2.0). React -> Ilha; styled with coatx + StyleX.
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import * as stylex from "@stylexjs/stylex";
import { atom } from "ilha";

import { button } from "../dist/button.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import { theme } from "../dist/themes.stylex.js";
import {
  colors as coatxColors,
  radii,
  shadows,
} from "../dist/tokens.stylex.js";
import { XIcon } from "./icons";
import { fonts, motion } from "./tokens.stylex.ts";

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${coatxColors.ring} 50%, transparent)`;

const styles = stylex.create({
  bar: {
    alignItems: "center",
    backgroundColor: coatxColors.popover,
    borderColor: coatxColors.border,
    borderRadius: radii.xl,
    borderStyle: "solid",
    borderWidth: 1,
    bottom: 20,
    boxShadow: shadows.lg,
    color: coatxColors.popoverForeground,
    display: "flex",
    gap: 10,
    left: "50%",
    maxWidth: "calc(100vw - 32px)",
    opacity: 0,
    paddingBottom: 6,
    paddingLeft: 14,
    paddingRight: 8,
    paddingTop: 6,
    position: "fixed",
    transform: "translate(-50%, calc(100% + 28px))",
    transitionDuration: "320ms, 200ms",
    transitionProperty: "transform, opacity",
    transitionTimingFunction: motion.easeOut,
    zIndex: 30,
  },
  barOpen: {
    opacity: 1,
    transform: "translate(-50%, 0)",
  },
  count: {
    color: coatxColors.mutedForeground,
    flexShrink: 0,
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 1,
    marginBlock: 0,
    whiteSpace: "nowrap",
  },
  names: {
    display: "flex",
    gap: 4,
    listStyleType: "none",
    marginBlock: 0,
    marginInline: 0,
    minWidth: 0,
    overflowX: "auto",
    paddingBlock: 0,
    paddingInline: 0,
    scrollbarWidth: "none",
  },
  name: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: coatxColors.secondary,
      ":hover": coatxColors.accent,
    },
    borderColor: coatxColors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: coatxColors.secondaryForeground,
    cursor: "pointer",
    display: "inline-flex",
    fontFamily: fonts.mono,
    fontSize: 12,
    gap: 6,
    height: 28,
    lineHeight: 1,
    outlineStyle: "none",
    paddingInline: 8,
    whiteSpace: "nowrap",
  },
});

interface Props {
  selected: string[];
  onSelectedChange: (names: string[]) => void;
  mode: "any" | "all";
  onModeChange: (mode: "any" | "all") => void;
  shown: number;
}

export function Filter(props: Props) {
  const { selected, mode, shown, onSelectedChange, onModeChange } = props;
  const names = atom(selected);

  // Clearing keeps the last names on the bar while it slides away.
  if (selected.length && selected !== names()) {
    const next = selected;
    queueMicrotask(() => {
      names.set(next);
    });
  }

  const open = selected.length > 0;
  const barTheme = theme("dark");
  const barAttrs = stylex.attrs(styles.bar, open && styles.barOpen);

  return (
    <section
      class={[barTheme.class, barAttrs.class].filter(Boolean).join(" ")}
      aria-label="Filters"
      data-open={open ? "" : undefined}
      inert={!open}
    >
      <p {...stylex.attrs(styles.count)} aria-live="polite">
        {open ? `${shown} ${shown === 1 ? "tile" : "tiles"}` : ""}
      </p>
      <ul {...stylex.attrs(styles.names)}>
        {names().map((name) => (
          <li key={name}>
            <button
              type="button"
              {...stylex.attrs(styles.name)}
              aria-label={`Remove ${name}`}
              onclick={() =>
                onSelectedChange(selected.filter((other) => other !== name))
              }
            >
              {name}
              <XIcon size={11} weight="bold" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      {selected.length > 1 && (
        <SegmentedControl
          aria-label="Match"
          value={mode}
          onValueChange={(value) => value && onModeChange(value)}
          {...segmentedControl()}
        >
          <SegmentedControlItem
            value="any"
            class={(state) =>
              segmentedControlItem({ checked: state.checked, size: "sm" }).class
            }
          >
            Any
          </SegmentedControlItem>
          <SegmentedControlItem
            value="all"
            class={(state) =>
              segmentedControlItem({ checked: state.checked, size: "sm" }).class
            }
          >
            All
          </SegmentedControlItem>
        </SegmentedControl>
      )}
      <button
        type="button"
        {...button({ size: "xs", variant: "secondary" })}
        onclick={() => onSelectedChange([])}
      >
        Clear filters
      </button>
    </section>
  );
}
