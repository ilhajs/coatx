import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii, shadows } from "./tokens.stylex.js";

export interface HoverCardOptions {
  class?: string;
  style?: string;
}

const fadeIn = stylex.keyframes({
  from: {
    opacity: 0,
    transform: "scale(0.96)",
  },
  to: {
    opacity: 1,
    transform: "scale(1)",
  },
});

export const hoverCardStyles = stylex.create({
  content: {
    animationDuration: "140ms",
    animationName: fadeIn,
    animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.md,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    outlineStyle: "none",
    paddingBlock: "1rem",
    paddingInline: "1rem",
    width: "16rem",
    zIndex: 50,
  },
});

/** Floating hover-card preview panel recipe. */
export const hoverCardContent = (options: HoverCardOptions = {}): CoatxAttrs =>
  toAttrs([hoverCardStyles.content], options);
