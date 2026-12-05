import * as stylex from "@stylexjs/stylex";

import { formatAttrs } from "./attrs.js";
import type { CoatxAttrs, CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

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

export type RadiusTokenName = {
  [K in keyof typeof radii]: (typeof radii)[K] extends stylex.StyleXVar<string>
    ? K
    : never;
}[keyof typeof radii];

export type FontTokenName = {
  [K in keyof typeof fonts]: (typeof fonts)[K] extends stylex.StyleXVar<string>
    ? K
    : never;
}[keyof typeof fonts];

export type ShadowTokenName = {
  [
    K in keyof typeof shadows
  ]: (typeof shadows)[K] extends stylex.StyleXVar<string> ? K : never;
}[keyof typeof shadows];

export type MotionTokenName = {
  [
    K in keyof typeof motion
  ]: (typeof motion)[K] extends stylex.StyleXVar<string> ? K : never;
}[keyof typeof motion];

export type ColorTokenOverrides = Partial<Record<ColorTokenName, string>>;

/**
 * Runtime token overrides grouped by token, plus the shadcn-style `radius`
 * shorthand (mirrors `--radius`: derives xs/sm/md/lg/xl; explicit `radii`
 * entries win over the derived values).
 */
export interface ThemeOverrides {
  colors?: Partial<Record<ColorTokenName, string>>;
  radii?: Partial<Record<RadiusTokenName, string>>;
  radius?: string;
  fonts?: Partial<Record<FontTokenName, string>>;
  shadows?: Partial<Record<ShadowTokenName, string>>;
  motion?: Partial<Record<MotionTokenName, string>>;
}

export type ThemeMode = "light" | "dark";

export type ThemeAttrs = CoatxAttrs;

const CSS_VAR_PATTERN = /^var\((?<name>--[^,)]+)/u;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

const extractVarName = (token: string): string | undefined =>
  CSS_VAR_PATTERN.exec(token)?.groups?.name;

/** Derive the shadcn `--radius` scale (xs/sm/md/lg/xl) from a base radius. */
const radiiFromBase = (
  base: string
): Partial<Record<RadiusTokenName, string>> => ({
  lg: base,
  md: `calc(${base} - 2px)`,
  sm: `calc(${base} - 4px)`,
  xl: `calc(${base} + 4px)`,
  xs: `calc(${base} - 6px)`,
});

type TokenVarGroup =
  | typeof colors
  | typeof fonts
  | typeof motion
  | typeof radii
  | typeof shadows;

type TokenOverrideValues =
  | Partial<Record<ColorTokenName, string>>
  | Partial<Record<FontTokenName, string>>
  | Partial<Record<MotionTokenName, string>>
  | Partial<Record<RadiusTokenName, string>>
  | Partial<Record<ShadowTokenName, string>>;

const groupVarNames = (group: TokenVarGroup): Map<string, string> => {
  const names = new Map<string, string>();

  for (const [key, tokenValue] of Object.entries(group)) {
    if (key === "__varGroupHash__" || !isNonEmptyString(tokenValue)) {
      continue;
    }

    const cssVar = extractVarName(tokenValue);

    if (cssVar) {
      names.set(key, cssVar);
    }
  }

  return names;
};

const collectGroupVars = (
  group: TokenVarGroup,
  values: TokenOverrideValues | undefined,
  vars: Record<string, string>
): boolean => {
  if (!values) {
    return false;
  }

  const names = groupVarNames(group);
  let hasAny = false;

  for (const [key, value] of Object.entries(values)) {
    if (!isNonEmptyString(value)) {
      continue;
    }

    const cssVar = names.get(key);

    if (cssVar) {
      vars[cssVar] = value;
      hasAny = true;
    }
  }

  return hasAny;
};

/**
 * Turn token overrides into a CSS custom-property map (`{ "--x...": value }`).
 */
export const tokenOverrideVars = (
  overrides: ThemeOverrides
): Record<string, string> | undefined => {
  const vars: Record<string, string> = {};

  const radiiOverrides =
    overrides.radius === undefined
      ? overrides.radii
      : { ...radiiFromBase(overrides.radius), ...overrides.radii };

  let hasAny = false;
  hasAny = collectGroupVars(colors, overrides.colors, vars) || hasAny;
  hasAny = collectGroupVars(radii, radiiOverrides, vars) || hasAny;
  hasAny = collectGroupVars(fonts, overrides.fonts, vars) || hasAny;
  hasAny = collectGroupVars(shadows, overrides.shadows, vars) || hasAny;
  hasAny = collectGroupVars(motion, overrides.motion, vars) || hasAny;

  return hasAny ? vars : undefined;
};

/**
 * Turn token overrides into an inline CSS custom-property string scoped to
 * the element you spread it on. Works with zero StyleX bundler plugin.
 */
export const tokenOverrides = (
  overrides: ThemeOverrides
): string | undefined => {
  const vars = tokenOverrideVars(overrides);

  if (!vars) {
    return undefined;
  }

  return Object.entries(vars)
    .map(([cssVar, value]) => `${cssVar}:${value}`)
    .join(";");
};

/**
 * Scoped theme attributes for a light or dark subtree, with optional runtime
 * token overrides grouped by token (`colors`, `radii`, `radius`, `fonts`,
 * `shadows`, `motion`). Returns framework-neutral `{ class, style }`;
 * adapt to React with `reactProps()` from `coatx/react`.
 */
export const theme = (
  mode: ThemeMode = "light",
  overrides?: ThemeOverrides,
  extra?: CoatxExtraOptions
): ThemeAttrs => {
  const inline = overrides ? tokenOverrides(overrides) : undefined;
  const base = stylex.attrs(mode === "dark" ? darkTheme : lightTheme);

  return formatAttrs(base.class, inline ?? base.style, extra);
};
