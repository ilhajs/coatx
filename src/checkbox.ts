import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, motion, radii, shadows } from "./tokens.stylex.js";

export interface CheckboxRecipeOptions {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  class?: string;
  style?: string;
}

export interface CheckboxIndicatorOptions {
  checked?: boolean;
  class?: string;
  style?: string;
}

export interface CheckboxGroupOptions {
  orientation?: "horizontal" | "vertical";
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const checkboxStyles = stylex.create({
  base: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-visible": colors.ring,
    },
    borderRadius: radii.xs,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: colors.primaryForeground,
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
    },
    display: "inline-flex",
    flexShrink: 0,
    height: "1rem",
    justifyContent: "center",
    opacity: {
      default: 1,
      ":disabled": 0.5,
    },
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty:
      "transform, background-color, border-color, box-shadow, color",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1rem",
  },
  checked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.primaryForeground,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  group: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  groupHorizontal: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: "1rem",
  },
  indicator: {
    alignItems: "center",
    color: "currentColor",
    display: "inline-flex",
    height: "0.875rem",
    justifyContent: "center",
    pointerEvents: "none",
    width: "0.875rem",
  },
  indicatorHidden: {
    opacity: 0,
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
});

/** shadcn/ui checkbox button recipe. */
export const checkbox = (options: CheckboxRecipeOptions = {}): CoatxAttrs => {
  const {
    checked = false,
    class: extraClass,
    disabled = false,
    indeterminate = false,
    invalid = false,
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      checkboxStyles.base,
      (checked || indeterminate) && checkboxStyles.checked,
      disabled && checkboxStyles.disabled,
      invalid && checkboxStyles.invalid,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Checkmark / dash indicator inside a checkbox. */
export const checkboxIndicator = (
  options: CheckboxIndicatorOptions = {}
): CoatxAttrs => {
  const { checked = true, class: extraClass, style: extraStyle } = options;

  return toAttrs(
    [checkboxStyles.indicator, !checked && checkboxStyles.indicatorHidden],
    { class: extraClass, style: extraStyle }
  );
};

/** Container for a group of checkboxes. */
export const checkboxGroup = (
  options: CheckboxGroupOptions = {}
): CoatxAttrs => {
  const {
    class: extraClass,
    orientation = "vertical",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      checkboxStyles.group,
      orientation === "horizontal" && checkboxStyles.groupHorizontal,
    ],
    { class: extraClass, style: extraStyle }
  );
};
