import * as stylex from "@stylexjs/stylex";

import { colors } from "./tokens.stylex.js";

/** Explicit light theme — resets tokens even when nested inside a dark scope. */
export const lightTheme = stylex.createTheme(colors, {
  accent: "oklch(0.97 0 0)",
  accentForeground: "oklch(0.205 0 0)",
  background: "oklch(1 0 0)",
  border: "oklch(0.922 0 0)",
  card: "oklch(1 0 0)",
  cardForeground: "oklch(0.145 0 0)",
  destructive: "oklch(0.577 0.245 27.325)",
  destructiveForeground: "oklch(0.985 0 0)",
  foreground: "oklch(0.145 0 0)",
  input: "oklch(0.922 0 0)",
  inputBackground: "transparent",
  muted: "oklch(0.97 0 0)",
  mutedForeground: "oklch(0.556 0 0)",
  popover: "oklch(1 0 0)",
  popoverForeground: "oklch(0.145 0 0)",
  primary: "oklch(0.205 0 0)",
  primaryForeground: "oklch(0.985 0 0)",
  ring: "oklch(0.708 0 0)",
  secondary: "oklch(0.97 0 0)",
  secondaryForeground: "oklch(0.205 0 0)",
});

/** Dark theme matching shadcn/ui Tailwind v4 Neutral / Vega dark oklch tokens. */
export const darkTheme = stylex.createTheme(colors, {
  accent: "oklch(0.269 0 0)",
  accentForeground: "oklch(0.985 0 0)",
  background: "oklch(0.145 0 0)",
  border: "oklch(1 0 0 / 10%)",
  card: "oklch(0.205 0 0)",
  cardForeground: "oklch(0.985 0 0)",
  destructive: "oklch(0.704 0.191 22.216)",
  destructiveForeground: "oklch(0.985 0 0)",
  foreground: "oklch(0.985 0 0)",
  input: "oklch(1 0 0 / 15%)",
  inputBackground: "oklch(1 0 0 / 4.5%)",
  muted: "oklch(0.269 0 0)",
  mutedForeground: "oklch(0.708 0 0)",
  popover: "oklch(0.205 0 0)",
  popoverForeground: "oklch(0.985 0 0)",
  primary: "oklch(0.922 0 0)",
  primaryForeground: "oklch(0.205 0 0)",
  ring: "oklch(0.556 0 0)",
  secondary: "oklch(0.269 0 0)",
  secondaryForeground: "oklch(0.985 0 0)",
});

export type ColorTokenName = {
  [
    K in keyof typeof colors
  ]: (typeof colors)[K] extends stylex.StyleXVar<string> ? K : never;
}[keyof typeof colors];

export type ColorTokenOverrides = Partial<Record<ColorTokenName, string>>;

export type ThemeMode = "light" | "dark";

export interface ThemeAttrs {
  class?: string;
  style?: string;
}

const CSS_VAR_PATTERN = /^var\((?<name>--[^,)]+)/u;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

const extractVarName = (token: string): string | undefined =>
  CSS_VAR_PATTERN.exec(token)?.groups?.name;

/**
 * Turn color token overrides into an inline CSS custom-property string scoped to
 * the element you spread it on. Works with zero StyleX bundler plugin.
 */
export const tokenOverrides = (
  overrides: ColorTokenOverrides
): string | undefined => {
  const declarations: string[] = [];

  for (const [key, tokenValue] of Object.entries(colors)) {
    if (key === "__varGroupHash__" || !isNonEmptyString(tokenValue)) {
      continue;
    }

    // SAFETY: `__varGroupHash__` was skipped above, so remaining own keys of `colors` are `ColorTokenName`.
    const override = overrides[key as ColorTokenName];

    if (!isNonEmptyString(override)) {
      continue;
    }

    const cssVar = extractVarName(tokenValue);

    if (cssVar) {
      declarations.push(`${cssVar}:${override}`);
    }
  }

  return declarations.length > 0 ? declarations.join(";") : undefined;
};

/**
 * Scoped theme attributes (`{ class, style }`) for a light or dark subtree,
 * with optional runtime color overrides (e.g. brand accent `primary` + `ring`).
 */
export const theme = (
  mode: ThemeMode = "light",
  overrides?: ColorTokenOverrides
): ThemeAttrs => {
  const base = stylex.attrs(mode === "dark" ? darkTheme : lightTheme);
  const inline = overrides ? tokenOverrides(overrides) : undefined;

  const style =
    base.style && inline ? `${base.style};${inline}` : (base.style ?? inline);

  const out: ThemeAttrs = {};

  if (base.class) {
    out.class = base.class;
  }

  if (style) {
    out.style = style;
  }

  return out;
};
