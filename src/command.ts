import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs, CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type CommandPartOptions = CoatxExtraOptions;

export interface CommandItemOptions extends CoatxExtraOptions {
  highlighted?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const COARSE_POINTER = "@media (pointer: coarse)";

const HIGHLIGHTED = ":is([data-highlighted], [data-focus], [data-focused])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const commandStyles = stylex.create({
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  empty: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    paddingBlock: "1.5rem",
    textAlign: "center",
  },
  group: {
    color: colors.foreground,
    overflow: "hidden",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
  },
  groupHeading: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
  input: {
    appearance: "none",
    backgroundColor: "transparent",
    borderStyle: "none",
    borderWidth: 0,
    color: colors.foreground,
    display: "flex",
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: {
      default: "0.875rem",
      [COARSE_POINTER]: "1rem",
    },
    height: "2.5rem",
    outlineStyle: "none",
    paddingBlock: "0.625rem",
    paddingInline: 0,
    WebkitTapHighlightColor: "transparent",
    width: "100%",
    "::placeholder": {
      color: colors.mutedForeground,
    },
  },
  inputWrapper: {
    alignItems: "center",
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    boxSizing: "border-box",
    display: "flex",
    gap: "0.5rem",
    height: "2.5rem",
    paddingInline: "0.75rem",
  },
  item: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [HIGHLIGHTED]: colors.accent,
      [SELECTED]: colors.accent,
    },
    borderRadius: radii.sm,
    boxSizing: "border-box",
    color: {
      default: colors.popoverForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
      [HIGHLIGHTED]: colors.accentForeground,
      [SELECTED]: colors.accentForeground,
    },
    cursor: {
      default: "default",
      [DISABLED]: "not-allowed",
    },
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: {
      default: 400,
      [SELECTED]: 500,
    },
    gap: "0.5rem",
    lineHeight: 1.4,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    position: "relative",
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  itemHighlighted: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  itemSelected: {
    fontWeight: 500,
  },
  list: {
    maxHeight: "18.75rem",
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehavior: "contain",
  },
  root: {
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    display: "flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    height: "100%",
    overflow: "hidden",
    width: "100%",
  },
  separator: {
    backgroundColor: colors.border,
    height: 1,
    marginInline: "-0.25rem",
  },
  shortcut: {
    color: colors.mutedForeground,
    fontFamily: fonts.mono,
    fontSize: "0.75rem",
    letterSpacing: "0.06em",
    marginInlineStart: "auto",
  },
});

/** Root command palette / combobox panel. */
export const command = (options: CommandPartOptions = {}): CoatxAttrs =>
  toAttrs([commandStyles.root], options);

/** Search input bar wrapper with bottom divider. */
export const commandInputWrapper = (
  options: CommandPartOptions = {}
): CoatxAttrs => toAttrs([commandStyles.inputWrapper], options);

/** Borderless search input inside `commandInputWrapper()`. */
export const commandInput = (options: CommandPartOptions = {}): CoatxAttrs =>
  toAttrs([commandStyles.input], options);

/** Scrollable command results list. */
export const commandList = (options: CommandPartOptions = {}): CoatxAttrs =>
  toAttrs([commandStyles.list], options);

/** Empty state message when no command matches. */
export const commandEmpty = (options: CommandPartOptions = {}): CoatxAttrs =>
  toAttrs([commandStyles.empty], options);

/** Grouped section of commands. */
export const commandGroup = (options: CommandPartOptions = {}): CoatxAttrs =>
  toAttrs([commandStyles.group], options);

/** Heading label inside `commandGroup()`. */
export const commandGroupHeading = (
  options: CommandPartOptions = {}
): CoatxAttrs => toAttrs([commandStyles.groupHeading], options);

/** Individual command / combobox option row. */
export const commandItem = (options: CommandItemOptions = {}): CoatxAttrs => {
  const { disabled = false, highlighted = false, selected = false } = options;

  return toAttrs(
    [
      commandStyles.item,
      highlighted && commandStyles.itemHighlighted,
      selected && commandStyles.itemSelected,
      disabled && commandStyles.disabled,
    ],
    options
  );
};

/** Divider between command groups. */
export const commandSeparator = (
  options: CommandPartOptions = {}
): CoatxAttrs => toAttrs([commandStyles.separator], options);

/** Right-aligned keyboard shortcut hint inside `commandItem()`. */
export const commandShortcut = (options: CommandPartOptions = {}): CoatxAttrs =>
  toAttrs([commandStyles.shortcut], options);
