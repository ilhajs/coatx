import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type ToastVariant = "default" | "destructive" | "success";

export interface ToastRecipeOptions {
  variant?: ToastVariant;
  class?: string;
  style?: string;
}

export interface ToastPartOptions {
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const toastStyles = stylex.create({
  action: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.secondary,
      },
    },
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
    cursor: "pointer",
    display: "inline-flex",
    flexShrink: 0,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    height: "1.75rem",
    justifyContent: "center",
    outlineStyle: "none",
    paddingInline: "0.625rem",
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.97)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "transform, background-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  base: {
    alignItems: "center",
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.lg,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    display: "flex",
    fontFamily: fonts.sans,
    gap: "0.75rem",
    justifyContent: "space-between",
    maxWidth: "24rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
    paddingBlock: "0.875rem",
    paddingInline: "1rem",
    pointerEvents: "auto",
    position: "relative",
    transform: {
      default: "translateY(0)",
      "@starting-style": {
        default: "translateY(100%)",
        [REDUCED_MOTION]: "translateY(0)",
      },
    },
    transitionDuration: {
      default: "400ms",
      [REDUCED_MOTION]: "180ms",
    },
    transitionProperty: {
      default: "transform, opacity",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: "ease",
    width: "100%",
  },
  close: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: "transparent",
    borderRadius: radii.xs,
    borderStyle: "solid",
    borderWidth: 1,
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: "pointer",
    display: "inline-flex",
    flexShrink: 0,
    height: "1.5rem",
    justifyContent: "center",
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "transform, background-color, color",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1.5rem",
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.8125rem",
    lineHeight: 1.4,
    marginBlock: 0,
  },
  region: {
    bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    maxWidth: "calc(100vw - 2rem)",
    pointerEvents: "none",
    position: "fixed",
    right: "calc(1rem + env(safe-area-inset-right, 0px))",
    width: "24rem",
    zIndex: 100,
  },
  title: {
    color: "inherit",
    fontSize: "0.875rem",
    fontWeight: 600,
    lineHeight: 1.3,
    marginBlock: 0,
  },
  variantDestructive: {
    borderColor: `color-mix(in oklab, ${colors.destructive} 55%, transparent)`,
    color: colors.destructive,
  },
  variantSuccess: {
    borderColor: "oklch(0.62 0.17 152 / 0.55)",
  },
});

const variantMap = {
  default: undefined,
  destructive: toastStyles.variantDestructive,
  success: toastStyles.variantSuccess,
} as const;

/** Fixed viewport region that stacks toast notifications (safe-area aware). */
export const toastRegion = (options: ToastPartOptions = {}): CoatxAttrs =>
  toAttrs([toastStyles.region], options);

/** Individual toast notification card recipe (interruptible CSS transition). */
export const toast = (options: ToastRecipeOptions = {}): CoatxAttrs => {
  const { class: extraClass, style: extraStyle, variant = "default" } = options;

  return toAttrs([toastStyles.base, variantMap[variant]], {
    class: extraClass,
    style: extraStyle,
  });
};

/** Toast title slot. */
export const toastTitle = (options: ToastPartOptions = {}): CoatxAttrs =>
  toAttrs([toastStyles.title], options);

/** Toast description slot. */
export const toastDescription = (options: ToastPartOptions = {}): CoatxAttrs =>
  toAttrs([toastStyles.description], options);

/** Toast inline action button recipe. */
export const toastAction = (options: ToastPartOptions = {}): CoatxAttrs =>
  toAttrs([toastStyles.action], options);

/** Toast dismiss button recipe. */
export const toastClose = (options: ToastPartOptions = {}): CoatxAttrs =>
  toAttrs([toastStyles.close], options);
