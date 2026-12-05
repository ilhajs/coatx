import * as stylex from "@stylexjs/stylex";

import { formatAttrs } from "./attrs.js";
import type {
  CoatxAttrs,
  CoatxExtraOptions,
  CoatxStyleValue,
} from "./attrs.js";
import { colors } from "./tokens.stylex.js";

/** Explicit light theme — resets tokens even when nested inside a dark scope. */
export const lightTheme = stylex.createTheme(colors, {
  accent: "oklch(0.97 0 0)",
  accentForeground: "oklch(0.205 0 0)",
  background: "oklch(1 0 0)",
  border: "oklch(0.922 0 0)",
  card: "oklch(1 0 0)",
  cardForeground: "oklch(0.145 0 0)",
  chart1: "oklch(0.646 0.222 41.116)",
  chart2: "oklch(0.6 0.118 184.704)",
  chart3: "oklch(0.398 0.07 227.392)",
  chart4: "oklch(0.828 0.189 84.429)",
  chart5: "oklch(0.769 0.188 70.08)",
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
  chart1: "oklch(0.488 0.243 264.376)",
  chart2: "oklch(0.696 0.17 162.48)",
  chart3: "oklch(0.769 0.188 70.08)",
  chart4: "oklch(0.627 0.265 303.9)",
  chart5: "oklch(0.645 0.246 16.439)",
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

export type ThemeAttrs = CoatxAttrs;

const CSS_VAR_PATTERN = /^var\((?<name>--[^,)]+)/u;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

const extractVarName = (token: string): string | undefined =>
  CSS_VAR_PATTERN.exec(token)?.groups?.name;

/**
 * Turn color token overrides into a CSS custom-property map (`{ "--x...": value }`).
 */
export const tokenOverrideVars = (
  overrides: ColorTokenOverrides
): Record<string, string> | undefined => {
  const vars: Record<string, string> = {};
  let hasAny = false;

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
      vars[cssVar] = override;
      hasAny = true;
    }
  }

  return hasAny ? vars : undefined;
};

/**
 * Turn color token overrides into an inline CSS custom-property string scoped to
 * the element you spread it on. Works with zero StyleX bundler plugin.
 */
export const tokenOverrides = (
  overrides: ColorTokenOverrides
): string | undefined => {
  const vars = tokenOverrideVars(overrides);

  if (!vars) {
    return undefined;
  }

  return Object.entries(vars)
    .map(([cssVar, value]) => `${cssVar}:${value}`)
    .join(";");
};

const isString = (value: CoatxStyleValue | undefined): value is string =>
  typeof value === "string";

/**
 * Scoped theme attributes for a light or dark subtree, with optional runtime
 * color overrides (e.g. brand accent `primary` + `ring`). Honors `configureCoatx()`
 * (`class` or `className`, `string` or `object` style).
 */
export const theme = (
  mode: ThemeMode = "light",
  overrides?: ColorTokenOverrides,
  extra?: CoatxExtraOptions
): ThemeAttrs => {
  const overrideVars = overrides ? tokenOverrideVars(overrides) : undefined;
  const inline = overrides ? tokenOverrides(overrides) : undefined;
  const extraStyle = extra?.style;

  let style = extraStyle ?? inline;

  if (inline && isString(extraStyle)) {
    style = `${inline};${extraStyle}`;
  } else if (overrideVars && extraStyle && !isString(extraStyle)) {
    style = { ...overrideVars, ...extraStyle };
  }

  const base = stylex.attrs(mode === "dark" ? darkTheme : lightTheme);

  return formatAttrs(base.class, base.style, {
    ...extra,
    style,
  });
};
