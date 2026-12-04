import { describe, expect, it } from "bun:test";

import { badge } from "../dist/badge.js";
import { button } from "../dist/button.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import { separator } from "../dist/separator.js";
import { theme } from "../dist/themes.stylex.js";

const TypeAnchors = () => {
  const ok = [
    button({ size: "sm", variant: "outline" }),
    badge({ variant: "secondary" }),
    segmentedControl({ orientation: "horizontal" }),
    segmentedControlItem({ checked: true, size: "sm" }),
    separator({ orientation: "vertical" }),
    theme("dark", { primary: "oklch(0.6 0.2 250)" }),
  ];

  // @ts-expect-error -- invalid button variant
  button({ variant: "rainbow" });

  // @ts-expect-error -- invalid button size
  button({ size: "xxl" });

  // @ts-expect-error -- invalid theme mode
  theme("midnight");

  // @ts-expect-error -- invalid color token key
  theme("light", { notAToken: "red" });

  // @ts-expect-error -- invalid separator orientation
  separator({ orientation: "diagonal" });

  return ok;
};

void TypeAnchors;

describe("type anchors", () => {
  it("keeps compiled types aligned with runtime recipes", () => {
    expect(button({ variant: "outline" }).class).toBeTruthy();
    expect(theme("dark").class).toBeTruthy();
  });
});
