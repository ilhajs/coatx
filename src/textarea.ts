import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii, shadows } from "./tokens.stylex.js";

export interface TextareaRecipeOptions {
  invalid?: boolean;
  disabled?: boolean;
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;

export const textareaStyles = stylex.create({
  base: {
    appearance: "none",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-visible": colors.ring,
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: colors.foreground,
    cursor: {
      default: "text",
      ":disabled": "not-allowed",
    },
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    minHeight: "4rem",
    opacity: {
      default: 1,
      ":disabled": 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.5rem",
    paddingInline: "0.75rem",
    resize: "vertical",
    transitionDuration: "150ms",
    transitionProperty: "border-color, box-shadow, color",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    width: "100%",
    "::placeholder": {
      color: colors.mutedForeground,
    },
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
});

/** shadcn/ui textarea recipe returning `{ class, style }`. */
export const textarea = (options: TextareaRecipeOptions = {}): CoatxAttrs => {
  const {
    class: extraClass,
    disabled = false,
    invalid = false,
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      textareaStyles.base,
      disabled && textareaStyles.disabled,
      invalid && textareaStyles.invalid,
    ],
    { class: extraClass, style: extraStyle }
  );
};
