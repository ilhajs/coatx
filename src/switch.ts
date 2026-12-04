import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, motion, radii, shadows } from "./tokens.stylex.js";

export type SwitchSize = "default" | "sm";

export interface SwitchRecipeOptions {
  checked?: boolean;
  disabled?: boolean;
  size?: SwitchSize;
  class?: string;
  style?: string;
}

export interface SwitchThumbOptions {
  checked?: boolean;
  size?: SwitchSize;
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const switchStyles = stylex.create({
  checked: {
    backgroundColor: colors.primary,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  root: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: colors.input,
    borderColor: "transparent",
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 2,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
    },
    display: "inline-flex",
    flexShrink: 0,
    height: "1.15rem",
    opacity: {
      default: 1,
      ":disabled": 0.5,
    },
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    transitionDuration: "160ms",
    transitionProperty: "background-color, border-color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "2rem",
  },
  rootSm: {
    height: "0.875rem",
    width: "1.5rem",
  },
  thumb: {
    backgroundColor: colors.background,
    borderRadius: radii.full,
    boxShadow: shadows.xs,
    display: "block",
    height: "0.875rem",
    pointerEvents: "none",
    transform: "translateX(0)",
    transitionDuration: {
      default: "180ms",
      [REDUCED_MOTION]: "0ms",
    },
    transitionProperty: "transform, background-color",
    transitionTimingFunction: motion.easeInOut,
    width: "0.875rem",
  },
  thumbChecked: {
    transform: "translateX(0.85rem)",
  },
  thumbSm: {
    height: "0.625rem",
    width: "0.625rem",
  },
  thumbSmChecked: {
    transform: "translateX(0.625rem)",
  },
});

/** shadcn/ui switch track recipe. */
export const switchRoot = (options: SwitchRecipeOptions = {}): CoatxAttrs => {
  const {
    checked = false,
    class: extraClass,
    disabled = false,
    size = "default",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      switchStyles.root,
      size === "sm" && switchStyles.rootSm,
      checked && switchStyles.checked,
      disabled && switchStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Sliding thumb inside a switch track. */
export const switchThumb = (options: SwitchThumbOptions = {}): CoatxAttrs => {
  const {
    checked = false,
    class: extraClass,
    size = "default",
    style: extraStyle,
  } = options;

  const checkedTransform =
    size === "sm" ? switchStyles.thumbSmChecked : switchStyles.thumbChecked;

  return toAttrs(
    [
      switchStyles.thumb,
      size === "sm" && switchStyles.thumbSm,
      checked && checkedTransform,
    ],
    { class: extraClass, style: extraStyle }
  );
};
