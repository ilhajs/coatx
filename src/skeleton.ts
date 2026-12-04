import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, radii } from "./tokens.stylex.js";

export interface SkeletonOptions {
  class?: string;
  style?: string;
}

const pulse = stylex.keyframes({
  "0%": { opacity: 1 },
  "50%": { opacity: 0.45 },
  "100%": { opacity: 1 },
});

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const skeletonStyles = stylex.create({
  base: {
    animationDuration: "2s",
    animationIterationCount: "infinite",
    animationName: {
      default: pulse,
      [REDUCED_MOTION]: "none",
    },
    animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
    backgroundColor: colors.accent,
    borderRadius: radii.md,
    display: "block",
  },
});

/** Pulsing loading placeholder recipe. */
export const skeleton = (options: SkeletonOptions = {}): CoatxAttrs =>
  toAttrs([skeletonStyles.base], options);
