import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts } from "./tokens.stylex.js";

export interface LabelRecipeOptions {
  disabled?: boolean;
  invalid?: boolean;
  class?: string;
  style?: string;
}

export const labelStyles = stylex.create({
  base: {
    alignItems: "center",
    color: colors.foreground,
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.5rem",
    lineHeight: 1,
    userSelect: "none",
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  invalid: {
    color: colors.destructive,
  },
});

/** shadcn/ui form label recipe returning `{ class, style }`. */
export const label = (options: LabelRecipeOptions = {}): CoatxAttrs => {
  const {
    class: extraClass,
    disabled = false,
    invalid = false,
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      labelStyles.base,
      disabled && labelStyles.disabled,
      invalid && labelStyles.invalid,
    ],
    { class: extraClass, style: extraStyle }
  );
};
