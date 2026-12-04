import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type AlertVariant = "default" | "destructive";

export interface AlertRecipeOptions {
  variant?: AlertVariant;
  class?: string;
  style?: string;
}

export interface AlertPartOptions {
  class?: string;
  style?: string;
}

export const alertStyles = stylex.create({
  base: {
    alignItems: "start",
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.cardForeground,
    columnGap: "0.75rem",
    display: "grid",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gridTemplateColumns: "auto 1fr",
    lineHeight: 1.5,
    paddingBlock: "0.75rem",
    paddingInline: "1rem",
    position: "relative",
    rowGap: "0.25rem",
    width: "100%",
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.875rem",
    gridColumnStart: "2",
    lineHeight: 1.5,
    marginBlock: 0,
  },
  title: {
    fontWeight: 500,
    gridColumnStart: "2",
    letterSpacing: "-0.01em",
    lineHeight: 1.25,
    marginBlock: 0,
    minHeight: "1rem",
  },
  variantDestructive: {
    borderColor: `color-mix(in oklab, ${colors.destructive} 50%, transparent)`,
    color: colors.destructive,
  },
});

/** shadcn/ui callout alert box recipe. */
export const alert = (options: AlertRecipeOptions = {}): CoatxAttrs => {
  const { class: extraClass, style: extraStyle, variant = "default" } = options;

  return toAttrs(
    [
      alertStyles.base,
      variant === "destructive" && alertStyles.variantDestructive,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Alert heading slot. */
export const alertTitle = (options: AlertPartOptions = {}): CoatxAttrs =>
  toAttrs([alertStyles.title], options);

/** Alert body copy slot. */
export const alertDescription = (options: AlertPartOptions = {}): CoatxAttrs =>
  toAttrs([alertStyles.description], options);
