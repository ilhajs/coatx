import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

export interface BadgeRecipeOptions {
  variant?: BadgeVariant;
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;

export const badgeStyles = stylex.create({
  base: {
    alignItems: "center",
    borderColor: "transparent",
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    display: "inline-flex",
    flexShrink: 0,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    gap: "0.25rem",
    justifyContent: "center",
    lineHeight: 1.25,
    outlineStyle: "none",
    paddingBlock: "0.125rem",
    paddingInline: "0.5rem",
    transitionDuration: "150ms",
    transitionProperty: "background-color, border-color, color, box-shadow",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    whiteSpace: "nowrap",
    width: "fit-content",
  },
  variantDefault: {
    backgroundColor: colors.primary,
    color: colors.primaryForeground,
  },
  variantDestructive: {
    backgroundColor: colors.destructive,
    color: colors.destructiveForeground,
  },
  variantOutline: {
    backgroundColor: "transparent",
    borderColor: colors.border,
    color: colors.foreground,
  },
  variantSecondary: {
    backgroundColor: colors.secondary,
    color: colors.secondaryForeground,
  },
});

const variantMap = {
  default: badgeStyles.variantDefault,
  destructive: badgeStyles.variantDestructive,
  outline: badgeStyles.variantOutline,
  secondary: badgeStyles.variantSecondary,
} as const;

/** shadcn/ui badge pill recipe returning `{ class, style }`. */
export const badge = (options: BadgeRecipeOptions = {}): CoatxAttrs => {
  const { class: extraClass, style: extraStyle, variant = "default" } = options;

  return toAttrs([badgeStyles.base, variantMap[variant]], {
    class: extraClass,
    style: extraStyle,
  });
};
