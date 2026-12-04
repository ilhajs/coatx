import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, motion, radii } from "./tokens.stylex.js";

export interface AccordionPartOptions {
  class?: string;
  style?: string;
}

export interface AccordionTriggerOptions {
  open?: boolean;
  disabled?: boolean;
  class?: string;
  style?: string;
}

export interface AccordionContentOptions {
  open?: boolean;
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";

export const accordionStyles = stylex.create({
  content: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    overflow: "hidden",
    paddingBottom: "1rem",
    paddingTop: 0,
  },
  contentClosed: {
    display: "none",
    paddingBottom: 0,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  header: {
    display: "flex",
    marginBlock: 0,
  },
  item: {
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
  },
  root: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
  },
  trigger: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: "transparent",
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
    },
    display: "flex",
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "1rem",
    justifyContent: "space-between",
    lineHeight: 1.4,
    outlineStyle: "none",
    paddingBlock: "1rem",
    paddingInline: 0,
    textAlign: "left",
    textDecoration: {
      default: "none",
      ":hover": {
        default: null,
        [FINE_HOVER]: "underline",
      },
    },
    touchAction: "manipulation",
    transitionDuration: "150ms",
    transitionProperty: "color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "100%",
  },
  triggerOpen: {
    color: colors.foreground,
  },
});

/** Root accordion / collapsible container. */
export const accordion = (options: AccordionPartOptions = {}): CoatxAttrs =>
  toAttrs([accordionStyles.root], options);

/** Individual bordered accordion item wrapper. */
export const accordionItem = (options: AccordionPartOptions = {}): CoatxAttrs =>
  toAttrs([accordionStyles.item], options);

/** Heading wrapper around `accordionTrigger()`. */
export const accordionHeader = (
  options: AccordionPartOptions = {}
): CoatxAttrs => toAttrs([accordionStyles.header], options);

/** Expand / collapse trigger button recipe. */
export const accordionTrigger = (
  options: AccordionTriggerOptions = {}
): CoatxAttrs => {
  const {
    class: extraClass,
    disabled = false,
    open = false,
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      accordionStyles.trigger,
      open && accordionStyles.triggerOpen,
      disabled && accordionStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Expandable content panel (also fits `Collapsible`). */
export const accordionContent = (
  options: AccordionContentOptions = {}
): CoatxAttrs => {
  const { class: extraClass, open = true, style: extraStyle } = options;

  return toAttrs(
    [accordionStyles.content, !open && accordionStyles.contentClosed],
    { class: extraClass, style: extraStyle }
  );
};
