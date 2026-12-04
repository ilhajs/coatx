import { describe, expect, it } from "bun:test";

import { badge } from "../dist/badge.js";
import { button } from "../dist/button.js";
import { checkbox } from "../dist/checkbox.js";
import { radio } from "../dist/radio.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import { selectTrigger } from "../dist/select.js";
import { separator } from "../dist/separator.js";
import { slider } from "../dist/slider.js";
import { switchRoot } from "../dist/switch.js";
import { theme } from "../dist/themes.stylex.js";
import { toggle } from "../dist/toggle.js";

const TypeAnchors = () => {
  const ok = [
    button({ size: "sm", variant: "outline" }),
    badge({ variant: "secondary" }),
    checkbox({ checked: true, indeterminate: false }),
    radio({ checked: true }),
    segmentedControl({ orientation: "horizontal" }),
    segmentedControlItem({ checked: true, size: "sm" }),
    selectTrigger({ size: "sm" }),
    separator({ orientation: "vertical" }),
    slider({ orientation: "vertical" }),
    switchRoot({ checked: true, size: "sm" }),
    toggle({ pressed: true, size: "lg", variant: "outline" }),
    theme("dark", { primary: "oklch(0.6 0.2 250)" }),
  ];

  // @ts-expect-error -- invalid button variant
  button({ variant: "rainbow" });

  // @ts-expect-error -- invalid button size
  button({ size: "xxl" });

  // @ts-expect-error -- invalid switch size
  switchRoot({ size: "xl" });

  // @ts-expect-error -- invalid select size
  selectTrigger({ size: "lg" });

  // @ts-expect-error -- invalid slider orientation
  slider({ orientation: "diagonal" });

  // @ts-expect-error -- invalid toggle variant
  toggle({ variant: "ghost" });

  // @ts-expect-error -- invalid toggle size
  toggle({ size: "xs" });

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
    expect(switchRoot({ checked: true }).class).toBeTruthy();
    expect(theme("dark").class).toBeTruthy();
  });
});
