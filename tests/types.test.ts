import { describe, expect, it } from "bun:test";

import type { CSSProperties } from "react";

import { alert } from "../dist/alert.js";
import { aspectRatio } from "../dist/aspect-ratio.js";
import { avatar } from "../dist/avatar.js";
import { badge } from "../dist/badge.js";
import { buttonGroup } from "../dist/button-group.js";
import { button } from "../dist/button.js";
import { chartTooltipIndicator } from "../dist/chart.js";
import { checkbox } from "../dist/checkbox.js";
import { dialogContent } from "../dist/dialog.js";
import { drawerContent } from "../dist/drawer.js";
import { emptyMedia } from "../dist/empty.js";
import { item } from "../dist/item.js";
import { nativeSelect } from "../dist/native-select.js";
import { paginationLink } from "../dist/pagination.js";
import { radio } from "../dist/radio.js";
import { reactProps } from "../dist/react.js";
import { resizablePanelGroup } from "../dist/resizable.js";
import { scrollAreaScrollbar } from "../dist/scroll-area.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import { selectTrigger } from "../dist/select.js";
import { separator } from "../dist/separator.js";
import { sheetContent } from "../dist/sheet.js";
import { sidebar } from "../dist/sidebar.js";
import { slider } from "../dist/slider.js";
import { spinner } from "../dist/spinner.js";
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
    aspectRatio({ ratio: "16/9" }),
    buttonGroup({ orientation: "vertical" }),
    chartTooltipIndicator({ indicator: "dashed", series: 3 }),
    drawerContent({ direction: "bottom" }),
    emptyMedia({ variant: "icon" }),
    item({ size: "sm", variant: "outline" }),
    nativeSelect({ size: "sm" }),
    resizablePanelGroup({ direction: "vertical" }),
    sidebar({ side: "left", variant: "floating" }),
    spinner({ size: "lg" }),
    theme("dark", {
      colors: {
        chart1: "oklch(0.65 0.2 40)",
        primary: "oklch(0.6 0.2 250)",
      },
    }),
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
  toast({ variant: "rainbow" });

  // @ts-expect-error -- invalid pagination link size
  paginationLink({ size: "lg" });

  // @ts-expect-error -- invalid theme mode
  theme("midnight");

  // @ts-expect-error -- invalid color token key
  theme("light", { colors: { notAToken: "red" } });

  // @ts-expect-error -- invalid separator orientation
  separator({ orientation: "diagonal" });

  // @ts-expect-error -- className is not a recipe option; use reactProps()
  button({ className: "cta" });

  const adapted: { className?: string; style?: CSSProperties } =
    reactProps(button());

  const btnStyle: string | undefined = button().style;

  void adapted;
  void btnStyle;

  // @ts-expect-error -- invalid resizable direction
  resizablePanelGroup({ direction: "diagonal" });

  // @ts-expect-error -- invalid drawer direction
  drawerContent({ direction: "center" });

  // @ts-expect-error -- invalid spinner size
  spinner({ size: "xl" });

  // @ts-expect-error -- invalid aspect ratio preset
  aspectRatio({ ratio: "5/4" });

  // @ts-expect-error -- invalid item variant
  item({ variant: "ghost" });

  // @ts-expect-error -- invalid native select size
  nativeSelect({ size: "lg" });

  // @ts-expect-error -- invalid button group orientation
  buttonGroup({ orientation: "diagonal" });

  // @ts-expect-error -- invalid empty media variant
  emptyMedia({ variant: "avatar" });

  // @ts-expect-error -- invalid sidebar variant
  sidebar({ variant: "overlay" });

  // @ts-expect-error -- invalid chart series number
  chartTooltipIndicator({ series: 9 });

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
