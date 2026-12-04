import * as stylex from "@stylexjs/stylex";

export interface CoatxAttrs {
  class?: string;
  style?: string;
}

export type StyleArg = stylex.StyleXStyles | false | null | undefined;

/**
 * Compile-free StyleX attribute composer: merges compiled StyleX style objects
 * into standard HTML/Ilha `{ class, style }` attributes.
 */
export const toAttrs = (
  styles: readonly StyleArg[],
  extra?: { class?: string; style?: string }
): CoatxAttrs => {
  const result = stylex.attrs(...styles);
  const mergedClass = [result.class, extra?.class].filter(Boolean).join(" ");
  const mergedStyle = [result.style, extra?.style].filter(Boolean).join(";");
  const out: CoatxAttrs = {};

  if (mergedClass) {
    out.class = mergedClass;
  }

  if (mergedStyle) {
    out.style = mergedStyle;
  }

  return out;
};
