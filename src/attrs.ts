import * as stylex from "@stylexjs/stylex";

export type CoatxStyleObject = Record<string, string | number>;

export type CoatxStyleValue = string | Readonly<CoatxStyleObject>;

export interface CoatxExtraOptions {
  class?: string;
  style?: CoatxStyleValue;
}

export interface CoatxAttrs {
  class?: string;
  style?: string;
}

export type StyleArg = stylex.StyleXStyles | false | null | undefined;

const KEBAB_PATTERN = /-(?<char>[a-z])/gu;
const CAMEL_PATTERN = /[A-Z]/gu;

const isString = (value: CoatxStyleValue | undefined): value is string =>
  typeof value === "string";

/**
 * Convert a kebab-case CSS property to its JS/React camelCase form.
 * Custom properties (`--*`) pass through verbatim; `-ms-` maps to the React
 * `ms` prefix while other vendor prefixes keep a capitalized prefix
 * (`-webkit-` → `Webkit`).
 */
export const toCamelProperty = (prop: string): string => {
  if (prop.startsWith("--")) {
    return prop;
  }

  const camel = prop
    .replace(/^-/u, "")
    .replaceAll(KEBAB_PATTERN, (_match, char: string) => char.toUpperCase());

  if (prop.startsWith("-ms-")) {
    return camel;
  }

  if (prop.startsWith("-")) {
    return camel.charAt(0).toUpperCase() + camel.slice(1);
  }

  return camel;
};

/**
 * Convert a camelCase (or vendor-prefixed React-style) property back to
 * kebab-case CSS. Custom properties (`--*`) pass through verbatim.
 */
export const toKebabProperty = (prop: string): string => {
  if (prop.startsWith("--")) {
    return prop;
  }

  if (/^ms[A-Z]/u.test(prop)) {
    return `-${prop.replaceAll(CAMEL_PATTERN, (char) => `-${char.toLowerCase()}`)}`;
  }

  return prop.replaceAll(CAMEL_PATTERN, (char) => `-${char.toLowerCase()}`);
};

/** Split a CSS declaration block on top-level `;`, ignoring quotes/parens. */
export const splitDeclarations = (cssText: string): string[] => {
  const parts: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let current = "";

  for (let i = 0; i < cssText.length; i += 1) {
    const char = cssText[i];

    if (quote) {
      current += char;

      if (char === "\\" && i + 1 < cssText.length) {
        current += cssText[i + 1];
        i += 1;
      } else if (char === quote) {
        quote = null;
      }

      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      current += char;
      continue;
    }

    if (char === "(") {
      depth += 1;
      current += char;
      continue;
    }

    if (char === ")") {
      if (depth > 0) {
        depth -= 1;
      }

      current += char;
      continue;
    }

    if (char === ";" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  parts.push(current);

  return parts;
};

/** Find the `:` separating a declaration's property from its value. */
const findDeclarationColon = (declaration: string): number => {
  let depth = 0;
  let quote: string | null = null;

  for (let i = 0; i < declaration.length; i += 1) {
    const char = declaration[i];

    if (quote) {
      if (char === "\\" && i + 1 < declaration.length) {
        i += 1;
      } else if (char === quote) {
        quote = null;
      }

      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "(") {
      depth += 1;
    } else if (char === ")") {
      if (depth > 0) {
        depth -= 1;
      }
    } else if (char === ":" && depth === 0) {
      return i;
    }
  }

  return -1;
};

/**
 * Parse an inline style string into `target` with camelCase keys (custom
 * properties pass through verbatim). Later declarations win per property.
 */
export const parseStyleString = (
  cssText: string,
  target: CoatxStyleObject
): void => {
  for (const part of splitDeclarations(cssText)) {
    const trimmed = part.trim();

    if (!trimmed) {
      continue;
    }

    const colonIdx = findDeclarationColon(trimmed);

    if (colonIdx === -1) {
      continue;
    }

    const rawKey = trimmed.slice(0, colonIdx).trim();
    const rawVal = trimmed.slice(colonIdx + 1).trim();

    if (rawKey && rawVal) {
      target[toCamelProperty(rawKey)] = rawVal;
    }
  }
};

export const serializeStyleObject = (
  obj: Readonly<CoatxStyleObject>
): string => {
  const parts: string[] = [];

  for (const [key, val] of Object.entries(obj)) {
    if (val === undefined) {
      continue;
    }

    parts.push(`${toKebabProperty(key)}:${String(val)}`);
  }

  return parts.join(";");
};

const mergeStylesToString = (
  base: string | undefined,
  extra: CoatxStyleValue | undefined
): string | undefined => {
  if (base === undefined && extra === undefined) {
    return undefined;
  }

  // Parse-then-serialize so `extra` overrides `base` per property and the
  // output never has `;;` or leading/trailing `;`.
  const merged: CoatxStyleObject = {};

  if (base) {
    parseStyleString(base, merged);
  }

  if (isString(extra)) {
    parseStyleString(extra, merged);
  } else if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      if (value !== undefined) {
        merged[toCamelProperty(key)] = value;
      }
    }
  }

  const serialized = serializeStyleObject(merged);

  return serialized || undefined;
};

/**
 * Merge a pre-resolved class/style pair with caller `extra` options into
 * framework-neutral `{ class, style }` attributes.
 */
export const formatAttrs = (
  baseClass: string | undefined,
  baseStyle: string | undefined,
  extra?: CoatxExtraOptions
): CoatxAttrs => {
  const mergedClass = [baseClass, extra?.class].filter(Boolean).join(" ");
  const mergedStyle = mergeStylesToString(baseStyle, extra?.style);

  const out: CoatxAttrs = {};

  if (mergedClass) {
    out.class = mergedClass;
  }

  if (mergedStyle !== undefined) {
    out.style = mergedStyle;
  }

  return out;
};

/**
 * Compile-free StyleX attribute composer: merges compiled StyleX style objects
 * into framework-agnostic `{ class, style }` attributes. Adapt to React with
 * `reactProps()` from `coatx/react`.
 */
export const toAttrs = (
  styles: readonly StyleArg[],
  extra?: CoatxExtraOptions
): CoatxAttrs => {
  const result = stylex.attrs(...styles);

  return formatAttrs(result.class, result.style, extra);
};
