import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii, shadows } from "./tokens.stylex.js";

export interface TooltipPartOptions {
  class?: string;
  style?: string;
}

const fadeIn = stylex.keyframes({
  from: {
    opacity: 0,
    transform: "scale(0.95)",
  },
  to: {
    opacity: 1,
    transform: "scale(1)",
  },
});

export const tooltipStyles = stylex.create({
  arrow: {
    backgroundColor: colors.primary,
    height: "0.4375rem",
    transform: "rotate(45deg)",
    width: "0.4375rem",
  },
  content: {
    animationDuration: "120ms",
    animationName: fadeIn,
    animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    boxShadow: shadows.sm,
    boxSizing: "border-box",
    color: colors.primaryForeground,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    lineHeight: 1.35,
    maxWidth: "20rem",
    paddingBlock: "0.375rem",
    paddingInline: "0.75rem",
    textWrap: "balance",
    width: "fit-content",
    zIndex: 50,
  },
});

/** Floating tooltip bubble recipe. */
export const tooltipContent = (options: TooltipPartOptions = {}): CoatxAttrs =>
  toAttrs([tooltipStyles.content], options);

/** Tooltip pointer diamond arrow. */
export const tooltipArrow = (options: TooltipPartOptions = {}): CoatxAttrs =>
  toAttrs([tooltipStyles.arrow], options);
