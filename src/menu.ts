import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export interface MenuPartOptions {
  class?: string;
  style?: string;
}

export interface MenuItemOptions {
  highlighted?: boolean;
  destructive?: boolean;
  inset?: boolean;
  disabled?: boolean;
  class?: string;
  style?: string;
}

export interface MenuCheckableItemOptions {
  highlighted?: boolean;
  disabled?: boolean;
  class?: string;
  style?: string;
}

export interface MenuLabelOptions {
  inset?: boolean;
  class?: string;
  style?: string;
}

export interface MenuSubTriggerOptions {
  highlighted?: boolean;
  open?: boolean;
  inset?: boolean;
  disabled?: boolean;
  class?: string;
  style?: string;
}

export interface MenubarTriggerOptions {
  active?: boolean;
  class?: string;
  style?: string;
}

const DESTRUCTIVE_HOVER = `color-mix(in oklab, ${colors.destructive} 12%, transparent)`;
const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const menuStyles = stylex.create({
  checkableItem: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderRadius: radii.sm,
    boxSizing: "border-box",
    color: {
      default: colors.popoverForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: "default",
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gap: "0.5rem",
    lineHeight: 1.4,
    outlineStyle: "none",
    paddingBlock: "0.375rem",
    paddingLeft: "2rem",
    paddingRight: "0.5rem",
    position: "relative",
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "100%",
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
    minWidth: "10rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
    outlineStyle: "none",
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
    transform: {
      default: "scale(1)",
      "@starting-style": {
        default: "scale(0.96)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transformOrigin: "var(--transform-origin, top left)",
    transitionDuration: "150ms",
    transitionProperty: {
      default: "transform, opacity",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: motion.easeOut,
    zIndex: 50,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  inset: {
    paddingLeft: "2rem",
  },
  item: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderRadius: radii.sm,
    boxSizing: "border-box",
    color: {
      default: colors.popoverForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: "default",
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gap: "0.5rem",
    lineHeight: 1.4,
    outlineStyle: "none",
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    position: "relative",
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "100%",
  },
  itemDestructive: {
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: DESTRUCTIVE_HOVER,
      },
    },
    color: {
      default: colors.destructive,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.destructive,
      },
    },
  },
  itemDestructiveHighlighted: {
    backgroundColor: DESTRUCTIVE_HOVER,
    color: colors.destructive,
  },
  itemHighlighted: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  label: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.8125rem",
    fontWeight: 600,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
  menubar: {
    alignItems: "center",
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.xs,
    boxSizing: "border-box",
    display: "inline-flex",
    gap: "0.25rem",
    height: "2.25rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
  },
  menubarTrigger: {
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
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: "default",
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: 1.25,
    outlineStyle: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.625rem",
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  menubarTriggerActive: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  separator: {
    backgroundColor: colors.border,
    height: 1,
    marginBlock: "0.25rem",
    marginInline: "-0.25rem",
  },
  shortcut: {
    color: colors.mutedForeground,
    fontFamily: fonts.mono,
    fontSize: "0.75rem",
    letterSpacing: "0.06em",
    marginLeft: "auto",
  },
});

/** Popup panel for dropdown menus, context menus, and submenus. */
export const menuContent = (options: MenuPartOptions = {}): CoatxAttrs =>
  toAttrs([menuStyles.content], options);

/** Action item inside a menu. */
export const menuItem = (options: MenuItemOptions = {}): CoatxAttrs => {
  const {
    class: extraClass,
    destructive = false,
    disabled = false,
    highlighted = false,
    inset = false,
    style: extraStyle,
  } = options;

  const highlightStyle = destructive
    ? menuStyles.itemDestructiveHighlighted
    : menuStyles.itemHighlighted;

  return toAttrs(
    [
      menuStyles.item,
      destructive && menuStyles.itemDestructive,
      highlighted && highlightStyle,
      inset && menuStyles.inset,
      disabled && menuStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Checkbox item inside a menu (leaves left gutter for indicator). */
export const menuCheckboxItem = (
  options: MenuCheckableItemOptions = {}
): CoatxAttrs => {
  const {
    class: extraClass,
    disabled = false,
    highlighted = false,
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      menuStyles.checkableItem,
      highlighted && menuStyles.itemHighlighted,
      disabled && menuStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Radio item inside a menu (leaves left gutter for indicator). */
export const menuRadioItem = (
  options: MenuCheckableItemOptions = {}
): CoatxAttrs => menuCheckboxItem(options);

/** Menu section heading label. */
export const menuLabel = (options: MenuLabelOptions = {}): CoatxAttrs => {
  const { class: extraClass, inset = false, style: extraStyle } = options;

  return toAttrs([menuStyles.label, inset && menuStyles.inset], {
    class: extraClass,
    style: extraStyle,
  });
};

/** Horizontal menu divider. */
export const menuSeparator = (options: MenuPartOptions = {}): CoatxAttrs =>
  toAttrs([menuStyles.separator], options);

/** Right-aligned keyboard shortcut hint inside a menu item. */
export const menuShortcut = (options: MenuPartOptions = {}): CoatxAttrs =>
  toAttrs([menuStyles.shortcut], options);

/** Submenu trigger item inside a menu. */
export const menuSubTrigger = (
  options: MenuSubTriggerOptions = {}
): CoatxAttrs => {
  const {
    class: extraClass,
    disabled = false,
    highlighted = false,
    inset = false,
    open = false,
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      menuStyles.item,
      (highlighted || open) && menuStyles.itemHighlighted,
      inset && menuStyles.inset,
      disabled && menuStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Horizontal desktop-style menubar container. */
export const menubar = (options: MenuPartOptions = {}): CoatxAttrs =>
  toAttrs([menuStyles.menubar], options);

/** Top-level trigger button inside `menubar()`. */
export const menubarTrigger = (
  options: MenubarTriggerOptions = {}
): CoatxAttrs => {
  const { active = false, class: extraClass, style: extraStyle } = options;

  return toAttrs(
    [menuStyles.menubarTrigger, active && menuStyles.menubarTriggerActive],
    { class: extraClass, style: extraStyle }
  );
};
