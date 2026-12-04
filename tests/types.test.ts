import { describe, expect, it } from "bun:test";

import { alert } from "../dist/alert.js";
import { avatar } from "../dist/avatar.js";
import { badge } from "../dist/badge.js";
import { button } from "../dist/button.js";
import { checkbox } from "../dist/checkbox.js";
import { configureCoatx } from "../dist/config.js";
import { dialogContent } from "../dist/dialog.js";
import { paginationLink } from "../dist/pagination.js";
import { radio } from "../dist/radio.js";
import { scrollAreaScrollbar } from "../dist/scroll-area.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import { selectTrigger } from "../dist/select.js";
import { separator } from "../dist/separator.js";
import { sheetContent } from "../dist/sheet.js";
import { slider } from "../dist/slider.js";
import { switchRoot } from "../dist/switch.js";
import { theme } from "../dist/themes.stylex.js";
import { toast } from "../dist/toast.js";
import { toggle } from "../dist/toggle.js";

const TypeAnchors = () => {
  const ok = [
    button({ size: "sm", variant: "outline" }),
    alert({ variant: "destructive" }),
    avatar({ size: "lg" }),
    badge({ variant: "secondary" }),
    checkbox({ checked: true, indeterminate: false }),
    dialogContent({ size: "lg" }),
    paginationLink({ active: true, size: "default" }),
    radio({ checked: true }),
    scrollAreaScrollbar({ orientation: "horizontal" }),
    segmentedControl({ orientation: "horizontal" }),
    segmentedControlItem({ checked: true, size: "sm" }),
    selectTrigger({ size: "sm" }),
    separator({ orientation: "vertical" }),
    sheetContent({ side: "left" }),
    slider({ orientation: "vertical" }),
    switchRoot({ checked: true, size: "sm" }),
    toast({ variant: "success" }),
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

  // @ts-expect-error -- invalid alert variant
  alert({ variant: "info" });

  // @ts-expect-error -- invalid avatar size
  avatar({ size: "xl" });

  // @ts-expect-error -- invalid scrollbar orientation
  scrollAreaScrollbar({ orientation: "both" });

  // @ts-expect-error -- invalid dialog size
  dialogContent({ size: "full" });

  // @ts-expect-error -- invalid sheet side
  sheetContent({ side: "center" });

  // @ts-expect-error -- invalid toast variant
  toast({ variant: "warning" });

  // @ts-expect-error -- invalid pagination link size
  paginationLink({ size: "lg" });

  // @ts-expect-error -- invalid theme mode
  theme("midnight");

  // @ts-expect-error -- invalid color token key
  theme("light", { notAToken: "red" });

  // @ts-expect-error -- invalid separator orientation
  separator({ orientation: "diagonal" });

  // @ts-expect-error -- invalid classProp
  configureCoatx({ classProp: "cls" });

  // @ts-expect-error -- invalid styleFormat
  configureCoatx({ styleFormat: "css" });

  // @ts-expect-error -- invalid per-call classProp
  button({ classProp: "cls" });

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
