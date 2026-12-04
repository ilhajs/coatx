import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { label } from "./label.js";
import type { LabelRecipeOptions } from "./label.js";
import { colors, fonts } from "./tokens.stylex.js";

export interface FieldPartOptions {
  class?: string;
  style?: string;
}

export const fieldStyles = stylex.create({
  description: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.8125rem",
    lineHeight: 1.45,
    marginBlock: 0,
  },
  error: {
    color: colors.destructive,
    fontFamily: fonts.sans,
    fontSize: "0.8125rem",
    fontWeight: 500,
    lineHeight: 1.45,
    marginBlock: 0,
  },
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    width: "100%",
  },
});

/** Form field container stacking label, control, description, and validation error. */
export const field = (options: FieldPartOptions = {}): CoatxAttrs =>
  toAttrs([fieldStyles.root], options);

/** Field label recipe (delegates to `label()`). */
export const fieldLabel = (options: LabelRecipeOptions = {}): CoatxAttrs =>
  label(options);

/** Helper text beneath a form control. */
export const fieldDescription = (options: FieldPartOptions = {}): CoatxAttrs =>
  toAttrs([fieldStyles.description], options);

/** Validation error message beneath a form control. */
export const fieldError = (options: FieldPartOptions = {}): CoatxAttrs =>
  toAttrs([fieldStyles.error], options);
