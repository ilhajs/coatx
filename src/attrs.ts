import * as stylex from "@stylexjs/stylex";

import { getCoatxConfig } from "./config.js";
import type { ClassPropName, CoatxConfig, StyleFormat } from "./config.js";

export type CoatxStyleObject = Record<string, string | number>;

export type CoatxStyleValue = string | Readonly<CoatxStyleObject>;

export interface CoatxExtraOptions {
  class?: string;
  className?: string;
  style?: CoatxStyleValue;
  classProp?: ClassPropName;
  styleFormat?: StyleFormat;
}

export interface CoatxAttrs {
  class?: string;
  className?: string;
  style?: CoatxStyleValue;
}

export type StyleArg = stylex.StyleXStyles | false | null | undefined;

const KEBAB_PATTERN = /-(?<char>[a-z])/gu;
const CAMEL_PATTERN = /[A-Z]/gu;

const isString = (value: CoatxStyleValue | undefined): value is string =>
  typeof value === "string";

const toCamelProperty = (prop: string): string =>
  prop.startsWith("--")
    ? prop
    : prop.replaceAll(KEBAB_PATTERN, (_match, char: string) =>
        char.toUpperCase()
      );

const toKebabProperty = (prop: string): string =>
  prop.startsWith("--")
    ? prop
    : prop.replaceAll(CAMEL_PATTERN, (char) => `-${char.toLowerCase()}`);

const parseStyleString = (cssText: string, target: CoatxStyleObject): void => {
  for (const part of cssText.split(";")) {
    const trimmed = part.trim();

    if (!trimmed) {
      continue;
    }

    const colonIdx = trimmed.indexOf(":");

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

const serializeStyleObject = (obj: Readonly<CoatxStyleObject>): string => {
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
  let extraText: string | undefined;

  if (isString(extra)) {
    extraText = extra;
  } else if (extra) {
    extraText = serializeStyleObject(extra);
  }

  const merged = [base, extraText].filter(Boolean).join(";");

  return merged || undefined;
};

const mergeStylesToObject = (
  base: string | undefined,
  extra: CoatxStyleValue | undefined
): CoatxStyleObject | undefined => {
  const merged: CoatxStyleObject = {};

  if (base) {
    parseStyleString(base, merged);
  }

  if (isString(extra)) {
    parseStyleString(extra, merged);
  } else if (extra) {
    Object.assign(merged, extra);
  }

  return Object.keys(merged).length > 0 ? merged : undefined;
};

const resolveFormat = (extra?: CoatxExtraOptions): CoatxConfig => {
  const globalConfig = getCoatxConfig();
  const classProp = extra?.classProp ?? globalConfig.classProp;

  if (extra?.styleFormat !== undefined) {
    return { classProp, styleFormat: extra.styleFormat };
  }

  if (extra?.classProp !== undefined) {
    return {
      classProp,
      styleFormat: extra.classProp === "className" ? "object" : "string",
    };
  }

  return { classProp, styleFormat: globalConfig.styleFormat };
};

/** Format pre-resolved class/style strings according to active `coatx` config. */
export const formatAttrs = (
  baseClass: string | undefined,
  baseStyle: string | undefined,
  extra?: CoatxExtraOptions
): CoatxAttrs => {
  const { classProp, styleFormat } = resolveFormat(extra);

  const mergedClass = [baseClass, extra?.class, extra?.className]
    .filter(Boolean)
    .join(" ");

  const mergedStyle =
    styleFormat === "object"
      ? mergeStylesToObject(baseStyle, extra?.style)
      : mergeStylesToString(baseStyle, extra?.style);

  const out: CoatxAttrs = {};

  if (mergedClass) {
    if (classProp === "className") {
      out.className = mergedClass;
    } else {
      out.class = mergedClass;
    }
  }

  if (mergedStyle !== undefined) {
    out.style = mergedStyle;
  }

  return out;
};

/**
 * Compile-free StyleX attribute composer: merges compiled StyleX style objects
 * into framework-agnostic attributes (`{ class, style }` by default, or
 * `{ className, style: { ... } }` when configured for React).
 */
export const toAttrs = (
  styles: readonly StyleArg[],
  extra?: CoatxExtraOptions
): CoatxAttrs => {
  const result = stylex.attrs(...styles);

  return formatAttrs(result.class, result.style, extra);
};
