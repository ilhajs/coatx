import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export interface PopoverPartOptions {
  class?: string;
  style?: string;
}

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const popoverStyles = stylex.create({
  arrow: {
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderStyle: "solid",
    borderWidth: 1,
    height: "0.5rem",
    transform: "rotate(45deg)",
    width: "0.5rem",
  },
  content: {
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
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
    outlineStyle: "none",
    paddingBlock: "1rem",
    paddingInline: "1rem",
    transform: {
      default: "scale(1)",
      "@starting-style": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transformOrigin: "var(--transform-origin, top center)",
    transitionDuration: "160ms",
    transitionProperty: {
      default: "transform, opacity",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: motion.easeOut,
    width: "18rem",
    zIndex: 50,
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.8125rem",
    lineHeight: 1.4,
    marginBlock: 0,
  },
  title: {
    color: colors.popoverForeground,
    fontSize: "0.875rem",
    fontWeight: 600,
    lineHeight: 1.3,
    marginBlock: 0,
  },
});

/** Floating popover panel recipe (origin-aware via `--transform-origin`). */
export const popoverContent = (options: PopoverPartOptions = {}): CoatxAttrs =>
  toAttrs([popoverStyles.content], options);

/** Popover directional arrow tip. */
export const popoverArrow = (options: PopoverPartOptions = {}): CoatxAttrs =>
  toAttrs([popoverStyles.arrow], options);

/** Popover heading slot. */
export const popoverTitle = (options: PopoverPartOptions = {}): CoatxAttrs =>
  toAttrs([popoverStyles.title], options);

/** Popover description slot. */
export const popoverDescription = (
  options: PopoverPartOptions = {}
): CoatxAttrs => toAttrs([popoverStyles.description], options);
