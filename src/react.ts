import type { CSSProperties } from "react";

import type { CoatxAttrs, CoatxStyleObject } from "./attrs.js";
import { parseStyleString } from "./attrs.js";

/** React-ready props derived from framework-neutral coatx attributes. */
export interface CoatxReactProps {
  className?: string;
  style?: CSSProperties;
}

/**
 * Adapt framework-neutral coatx attributes (`{ class, style }`) to React
 * props (`{ className, style: CSSProperties }`). The style string is parsed
 * into a camelCase object (`--custom-props` kept verbatim, `-ms-` → `ms`,
 * `-webkit-` → `Webkit` per React convention).
 *
 * Usage: `<button {...reactProps(button({ variant: "outline" }))} />`.
 */
export const reactProps = (attrs: CoatxAttrs): CoatxReactProps => {
  const out: CoatxReactProps = {};

  if (attrs.class) {
    out.className = attrs.class;
  }

  if (attrs.style) {
    const style: CoatxStyleObject = {};
    parseStyleString(attrs.style, style);

    // SAFETY: parseStyleString emits camelCase CSS properties with string values, matching React's CSSProperties contract (custom properties pass through verbatim).
    out.style = style as CSSProperties;
  }

  return out;
};
