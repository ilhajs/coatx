import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, motion, radii, shadows } from "./tokens.stylex.js";

export type SliderOrientation = "horizontal" | "vertical";

export interface SliderOptions {
  orientation?: SliderOrientation;
  disabled?: boolean;
  class?: string;
  style?: string;
}

export interface SliderTrackOptions {
  orientation?: SliderOrientation;
  class?: string;
  style?: string;
}

export interface SliderThumbOptions {
  disabled?: boolean;
  class?: string;
  style?: string;
}

const FOCUS_RING = `0 0 0 4px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const sliderStyles = stylex.create({
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  range: {
    backgroundColor: colors.primary,
    borderRadius: radii.full,
    height: "100%",
    position: "absolute",
  },
  rangeVertical: {
    height: "auto",
    width: "100%",
  },
  root: {
    alignItems: "center",
    boxSizing: "border-box",
    display: "flex",
    position: "relative",
    touchAction: "none",
    userSelect: "none",
    width: "100%",
  },
  rootVertical: {
    flexDirection: "column",
    height: "100%",
    minHeight: "11rem",
    width: "auto",
  },
  thumb: {
    backgroundColor: colors.background,
    borderColor: colors.primary,
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.sm,
      ":focus-visible": FOCUS_RING,
      ":hover": {
        default: null,
        [FINE_HOVER]: FOCUS_RING,
      },
    },
    boxSizing: "border-box",
    cursor: {
      default: "grab",
      ":active": "grabbing",
      ":disabled": "not-allowed",
    },
    display: "block",
    flexShrink: 0,
    height: "1rem",
    outlineStyle: "none",
    transform: {
      default: "scale(1)",
      ":active": {
        default: "scale(1.12)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transitionDuration: "150ms",
    transitionProperty: "transform, box-shadow, border-color",
    transitionTimingFunction: motion.easeOut,
    WebkitTapHighlightColor: "transparent",
    width: "1rem",
  },
  track: {
    backgroundColor: colors.muted,
    borderRadius: radii.full,
    flexGrow: 1,
    height: "0.375rem",
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  trackVertical: {
    height: "100%",
    width: "0.375rem",
  },
});

/** Root slider container. */
export const slider = (options: SliderOptions = {}): CoatxAttrs => {
  const {
    class: extraClass,
    disabled = false,
    orientation = "horizontal",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      sliderStyles.root,
      orientation === "vertical" && sliderStyles.rootVertical,
      disabled && sliderStyles.disabled,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Slider background rail track. */
export const sliderTrack = (options: SliderTrackOptions = {}): CoatxAttrs => {
  const {
    class: extraClass,
    orientation = "horizontal",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      sliderStyles.track,
      orientation === "vertical" && sliderStyles.trackVertical,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Filled range bar inside `sliderTrack()`. */
export const sliderRange = (options: SliderTrackOptions = {}): CoatxAttrs => {
  const {
    class: extraClass,
    orientation = "horizontal",
    style: extraStyle,
  } = options;

  return toAttrs(
    [
      sliderStyles.range,
      orientation === "vertical" && sliderStyles.rangeVertical,
    ],
    { class: extraClass, style: extraStyle }
  );
};

/** Draggable slider thumb handle. */
export const sliderThumb = (options: SliderThumbOptions = {}): CoatxAttrs => {
  const { class: extraClass, disabled = false, style: extraStyle } = options;

  return toAttrs([sliderStyles.thumb, disabled && sliderStyles.disabled], {
    class: extraClass,
    style: extraStyle,
  });
};
