import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export interface KbdOptions {
  class?: string;
  style?: string;
}

export const kbdStyles = stylex.create({
  base: {
    alignItems: "center",
    backgroundColor: colors.muted,
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.mutedForeground,
    display: "inline-flex",
    fontFamily: fonts.mono,
    fontSize: "0.75rem",
    fontWeight: 500,
    gap: "0.25rem",
    height: "1.25rem",
    justifyContent: "center",
    lineHeight: 1,
    minWidth: "1.25rem",
    paddingInline: "0.25rem",
    pointerEvents: "none",
    userSelect: "none",
    whiteSpace: "nowrap",
  },
  group: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.25rem",
  },
});

/** Keyboard keycap badge recipe. */
export const kbd = (options: KbdOptions = {}): CoatxAttrs =>
  toAttrs([kbdStyles.base], options);

/** Inline group of keyboard keycaps. */
export const kbdGroup = (options: KbdOptions = {}): CoatxAttrs =>
  toAttrs([kbdStyles.group], options);
