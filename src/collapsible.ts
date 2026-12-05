import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs, CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii } from "./tokens.stylex.js";

export interface CollapsibleTriggerOptions extends CoatxExtraOptions {
  open?: boolean;
  disabled?: boolean;
}

export interface CollapsibleContentOptions extends CoatxExtraOptions {
  open?: boolean;
}

export type CollapsiblePartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const OPEN = ":is([open], [data-state=open], [data-open])";
const EXPANDED = ":is([aria-expanded=true], [data-state=open], [data-open])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const collapsibleStyles = stylex.create({
  content: {
    color: colors.foreground,
    display: {
      default: "flex",
      [OPEN]: "flex",
    },
    flexDirection: "column",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gap: "0.5rem",
    lineHeight: 1.5,
    overflow: "hidden",
  },
  contentClosed: {
    display: "none",
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    width: "100%",
  },
  trigger: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [EXPANDED]: `color-mix(in oklab, ${colors.accent} 60%, transparent)`,
    },
    borderColor: "transparent",
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.5rem",
    justifyContent: "space-between",
    lineHeight: 1.4,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.5rem",
    paddingInline: "0.75rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    touchAction: "manipulation",
    transform: {
      default: "scale(1)",
      ":active": {
        default: "scale(0.985)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "background-color, color, box-shadow, transform",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  triggerOpen: {
    backgroundColor: `color-mix(in oklab, ${colors.accent} 60%, transparent)`,
  },
});

/** Root container for a standalone disclosure / collapsible section. */
export const collapsible = (options: CollapsiblePartOptions = {}): CoatxAttrs =>
  toAttrs([collapsibleStyles.root], options);

/** Disclosure button that toggles `collapsibleContent()`. */
export const collapsibleTrigger = (
  options: CollapsibleTriggerOptions = {}
): CoatxAttrs => {
  const { disabled = false, open = false } = options;

  return toAttrs(
    [
      collapsibleStyles.trigger,
      open && collapsibleStyles.triggerOpen,
      disabled && collapsibleStyles.disabled,
    ],
    options
  );
};

/** Show/hide disclosure panel controlled by `collapsibleTrigger()`. */
export const collapsibleContent = (
  options: CollapsibleContentOptions = {}
): CoatxAttrs => {
  const { open = true } = options;

  return toAttrs(
    [collapsibleStyles.content, !open && collapsibleStyles.contentClosed],
    options
  );
};
