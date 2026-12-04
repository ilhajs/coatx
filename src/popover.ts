import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii, shadows } from "./tokens.stylex.js";

export interface PopoverPartOptions {
  class?: string;
  style?: string;
}

const popIn = stylex.keyframes({
  from: {
    opacity: 0,
    transform: "scale(0.96)",
  },
  to: {
    opacity: 1,
    transform: "scale(1)",
  },
});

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
    animationDuration: "140ms",
    animationName: popIn,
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

/** Floating popover panel recipe. */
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
