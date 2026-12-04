import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarRecipeOptions {
  size?: AvatarSize;
  class?: string;
  style?: string;
}

export interface AvatarPartOptions {
  class?: string;
  style?: string;
}

export const avatarStyles = stylex.create({
  fallback: {
    alignItems: "center",
    backgroundColor: colors.muted,
    borderRadius: radii.full,
    color: colors.mutedForeground,
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    height: "100%",
    justifyContent: "center",
    lineHeight: 1,
    userSelect: "none",
    width: "100%",
  },
  image: {
    aspectRatio: "1 / 1",
    display: "block",
    height: "100%",
    objectFit: "cover",
    width: "100%",
  },
  root: {
    alignItems: "center",
    borderRadius: radii.full,
    boxSizing: "border-box",
    display: "inline-flex",
    flexShrink: 0,
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    verticalAlign: "middle",
  },
  sizeDefault: {
    height: "2rem",
    width: "2rem",
  },
  sizeLg: {
    height: "2.5rem",
    width: "2.5rem",
  },
  sizeSm: {
    height: "1.5rem",
    width: "1.5rem",
  },
});

const sizeMap = {
  default: avatarStyles.sizeDefault,
  lg: avatarStyles.sizeLg,
  sm: avatarStyles.sizeSm,
} as const;

/** shadcn/ui circular avatar frame recipe. */
export const avatar = (options: AvatarRecipeOptions = {}): CoatxAttrs => {
  const { class: extraClass, size = "default", style: extraStyle } = options;

  return toAttrs([avatarStyles.root, sizeMap[size]], {
    class: extraClass,
    style: extraStyle,
  });
};

/** Avatar `<img>` element recipe. */
export const avatarImage = (options: AvatarPartOptions = {}): CoatxAttrs =>
  toAttrs([avatarStyles.image], options);

/** Fallback initials / icon slot inside `avatar()`. */
export const avatarFallback = (options: AvatarPartOptions = {}): CoatxAttrs =>
  toAttrs([avatarStyles.fallback], options);
