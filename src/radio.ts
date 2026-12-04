import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, radii, shadows } from "./tokens.stylex.js";

export interface RadioGroupOptions {
  orientation?: "horizontal" | "vertical";
  class?: string;
  style?: string;
}

export interface RadioRecipeOptions {
  checked?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  class?: string;
  style?: string;
}

export interface RadioIndicatorOptions {
  checked?: boolean;
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;

export const radioStyles = stylex.create({
  base: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-visible": colors.ring,
    },
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: colors.primary,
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
    transitionDuration: "150ms",
    transitionProperty: "border-color, box-shadow, color",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    width: "1rem",
  },
  checked: {
    borderColor: colors.primary,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  group: {
    display: "grid",
    gap: "0.75rem",
  },
  groupHorizontal: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
  },
  indicator: {
    backgroundColor: colors.primary,
    borderRadius: radii.full,
    display: "block",
    height: "0.5rem",
    pointerEvents: "none",
    transform: "scale(1)",
    transitionDuration: "120ms",
    transitionProperty: "transform, opacity",
    width: "0.5rem",
  },
  indicatorHidden: {
    opacity: 0,
    transform: "scale(0)",
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
});

/** Container for a radio group. */
export const radioGroup = (options: RadioGroupOptions = {}): CoatxAttrs => {
  const {
    class: extraClass,
    orientation = "vertical",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      radioStyles.group,
      orientation === "horizontal" && radioStyles.groupHorizontal,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** shadcn/ui circular radio button recipe. */
export const radio = (options: RadioRecipeOptions = {}): CoatxAttrs => {
  const {
    checked = false,
    class: extraClass,
    disabled = false,
    invalid = false,
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      radioStyles.base,
      checked && radioStyles.checked,
      disabled && radioStyles.disabled,
      invalid && radioStyles.invalid,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Inner dot indicator for a checked radio item. */
export const radioIndicator = (
  options: RadioIndicatorOptions = {}
): CoatxAttrs => {
  const { checked = true, class: extraClass, style: extraStyle } = options;

  return toAttrs(
    [radioStyles.indicator, !checked && radioStyles.indicatorHidden],
    { class: extraClass, style: extraStyle }
  );
};
