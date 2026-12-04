import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type SegmentedOrientation = "horizontal" | "vertical";

export type SegmentedSize = "default" | "sm";

export interface SegmentedControlOptions {
  orientation?: SegmentedOrientation;
  disabled?: boolean;
  fullWidth?: boolean;
  class?: string;
  style?: string;
}

export interface SegmentedControlItemOptions {
  checked?: boolean;
  disabled?: boolean;
  size?: SegmentedSize;
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const segmentedControlStyles = stylex.create({
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  fullWidth: {
    display: "flex",
    width: "100%",
  },
  indicator: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.xs,
    boxSizing: "border-box",
    insetBlock: "0.1875rem",
    left: 0,
    pointerEvents: "none",
    position: "absolute",
    transitionDuration: {
      default: "180ms",
      [REDUCED_MOTION]: "0ms",
    },
    transitionProperty: "transform, width, height",
    transitionTimingFunction: motion.easeOut,
  },
  item: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: "transparent",
    borderColor: "transparent",
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.foreground,
      },
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
    },
    display: "inline-flex",
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.375rem",
    height: "1.875rem",
    justifyContent: "center",
    lineHeight: 1.25,
    opacity: {
      default: 1,
      ":disabled": 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.75rem",
    position: "relative",
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.98)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "150ms",
    transitionProperty:
      "transform, background-color, border-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
    zIndex: 1,
  },
  itemChecked: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
  },
  itemSm: {
    fontSize: "0.8125rem",
    height: "1.625rem",
    paddingInline: "0.625rem",
  },
  root: {
    alignItems: "center",
    backgroundColor: colors.muted,
    borderRadius: radii.md,
    boxSizing: "border-box",
    color: colors.mutedForeground,
    display: "inline-flex",
    gap: "0.1875rem",
    paddingBlock: "0.1875rem",
    paddingInline: "0.1875rem",
    position: "relative",
  },
  vertical: {
    alignItems: "stretch",
    flexDirection: "column",
  },
});

/** Root track for a segmented control (e.g. Appearance switcher). */
export const segmentedControl = (
  options: SegmentedControlOptions = {}
): CoatxAttrs => {
  const {
    class: extraClass,
    disabled = false,
    fullWidth = false,
    orientation = "horizontal",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      segmentedControlStyles.root,
      orientation === "vertical" && segmentedControlStyles.vertical,
      fullWidth && segmentedControlStyles.fullWidth,
      disabled && segmentedControlStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Individual segment button; pass `checked: state.checked` from `@ilha/ui-sdk`. */
export const segmentedControlItem = (
  options: SegmentedControlItemOptions = {}
): CoatxAttrs => {
  const {
    checked = false,
    class: extraClass,
    disabled = false,
    size = "default",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      segmentedControlStyles.item,
      size === "sm" && segmentedControlStyles.itemSm,
      checked && segmentedControlStyles.itemChecked,
      disabled && segmentedControlStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Optional sliding indicator backing element. */
export const segmentedControlIndicator = (extra?: {
  class?: string;
  style?: string;
}): CoatxAttrs => toAttrs([segmentedControlStyles.indicator], extra);
