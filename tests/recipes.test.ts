import { describe, expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import path from "node:path";

import * as stylex from "@stylexjs/stylex";

import {
  accordion,
  accordionContent,
  accordionHeader,
  accordionItem,
  accordionTrigger,
} from "../dist/accordion.js";
import { alert, alertDescription, alertTitle } from "../dist/alert.js";
import { aspectRatio, aspectRatioContent } from "../dist/aspect-ratio.js";
import { avatar, avatarFallback, avatarImage } from "../dist/avatar.js";
import { badge } from "../dist/badge.js";
import {
  breadcrumb,
  breadcrumbEllipsis,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbSeparator,
} from "../dist/breadcrumb.js";
import {
  buttonGroup,
  buttonGroupSeparator,
  buttonGroupText,
} from "../dist/button-group.js";
import { button, buttonStyles } from "../dist/button.js";
import {
  calendar,
  calendarDay,
  calendarGrid,
  calendarHeader,
  calendarHeading,
  calendarNav,
  calendarNavButton,
  calendarWeek,
  calendarWeekday,
  calendarWeekdays,
} from "../dist/calendar.js";
import {
  card,
  cardAction,
  cardContent,
  cardDescription,
  cardFooter,
  cardHeader,
  cardTitle,
} from "../dist/card.js";
import {
  carousel,
  carouselContent,
  carouselDot,
  carouselDots,
  carouselItem,
  carouselNext,
  carouselPrevious,
  carouselViewport,
} from "../dist/carousel.js";
import {
  chartContainer,
  chartLegend,
  chartLegendItem,
  chartLegendSwatch,
  chartTooltip,
  chartTooltipIndicator,
  chartTooltipItem,
  chartTooltipLabel,
} from "../dist/chart.js";
import {
  checkbox,
  checkboxGroup,
  checkboxIndicator,
} from "../dist/checkbox.js";
import {
  collapsible,
  collapsibleContent,
  collapsibleTrigger,
} from "../dist/collapsible.js";
import {
  combobox,
  comboboxChip,
  comboboxChipRemove,
  comboboxChips,
  comboboxContent,
  comboboxEmpty,
  comboboxGroup,
  comboboxInput,
  comboboxItem,
  comboboxLabel,
  comboboxList,
} from "../dist/combobox.js";
import {
  command,
  commandEmpty,
  commandGroup,
  commandGroupHeading,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
  commandSeparator,
  commandShortcut,
} from "../dist/command.js";
import {
  dialogBackdrop,
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogFooter,
  dialogHeader,
  dialogTitle,
} from "../dist/dialog.js";
import {
  drawerBackdrop,
  drawerContent,
  drawerDescription,
  drawerFooter,
  drawerHandle,
  drawerHeader,
  drawerTitle,
} from "../dist/drawer.js";
import {
  empty,
  emptyContent,
  emptyDescription,
  emptyHeader,
  emptyMedia,
  emptyTitle,
} from "../dist/empty.js";
import {
  field,
  fieldDescription,
  fieldError,
  fieldLabel,
} from "../dist/field.js";
import { hoverCardContent } from "../dist/hover-card.js";
import type { CoatxAttrs, CoatxExtraOptions } from "../dist/index.js";
import * as coatxIndex from "../dist/index.js";
import {
  inputOtp,
  inputOtpCaret,
  inputOtpGroup,
  inputOtpSeparator,
  inputOtpSlot,
} from "../dist/input-otp.js";
import { input, inputAddon, inputGroup } from "../dist/input.js";
import {
  item,
  itemActions,
  itemContent,
  itemDescription,
  itemGroup,
  itemMedia,
  itemSeparator,
  itemTitle,
} from "../dist/item.js";
import { kbd, kbdGroup } from "../dist/kbd.js";
import { label } from "../dist/label.js";
import {
  menubar,
  menubarTrigger,
  menuCheckboxItem,
  menuContent,
  menuItem,
  menuLabel,
  menuRadioItem,
  menuSeparator,
  menuShortcut,
  menuSubTrigger,
} from "../dist/menu.js";
import {
  nativeSelect,
  nativeSelectIcon,
  nativeSelectWrapper,
} from "../dist/native-select.js";
import {
  navigationMenu,
  navigationMenuContent,
  navigationMenuIndicator,
  navigationMenuItem,
  navigationMenuLink,
  navigationMenuList,
  navigationMenuTrigger,
  navigationMenuViewport,
} from "../dist/navigation-menu.js";
import {
  pagination,
  paginationContent,
  paginationEllipsis,
  paginationItem,
  paginationLink,
} from "../dist/pagination.js";
import {
  popoverArrow,
  popoverContent,
  popoverDescription,
  popoverTitle,
} from "../dist/popover.js";
import {
  progress,
  progressIndicator,
  progressLabel,
  progressTrack,
  progressValue,
} from "../dist/progress.js";
import { radio, radioGroup, radioIndicator } from "../dist/radio.js";
import { reactProps } from "../dist/react.js";
import {
  resizableHandle,
  resizableHandleGrip,
  resizablePanel,
  resizablePanelGroup,
} from "../dist/resizable.js";
import {
  scrollArea,
  scrollAreaCorner,
  scrollAreaScrollbar,
  scrollAreaThumb,
  scrollAreaViewport,
} from "../dist/scroll-area.js";
import {
  segmentedControl,
  segmentedControlIndicator,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import {
  selectContent,
  selectGroup,
  selectItem,
  selectLabel,
  selectSeparator,
  selectTrigger,
  selectValue,
} from "../dist/select.js";
import { separator } from "../dist/separator.js";
import {
  sheetBackdrop,
  sheetClose,
  sheetContent,
  sheetDescription,
  sheetFooter,
  sheetHeader,
  sheetTitle,
} from "../dist/sheet.js";
import {
  sidebar,
  sidebarContent,
  sidebarFooter,
  sidebarGroup,
  sidebarGroupLabel,
  sidebarHeader,
  sidebarInset,
  sidebarMenu,
  sidebarMenuBadge,
  sidebarMenuButton,
  sidebarMenuItem,
  sidebarMenuSub,
  sidebarProvider,
  sidebarRail,
  sidebarSeparator,
  sidebarTrigger,
} from "../dist/sidebar.js";
import { skeleton } from "../dist/skeleton.js";
import {
  slider,
  sliderRange,
  sliderThumb,
  sliderTrack,
} from "../dist/slider.js";
import { spinner } from "../dist/spinner.js";
import { switchRoot, switchThumb } from "../dist/switch.js";
import {
  table,
  tableBody,
  tableCaption,
  tableCell,
  tableContainer,
  tableFooter,
  tableHead,
  tableHeader,
  tableRow,
} from "../dist/table.js";
import { tabs, tabsList, tabsPanel, tabsTab } from "../dist/tabs.js";
import { textarea } from "../dist/textarea.js";
import {
  darkTheme,
  lightTheme,
  theme,
  tokenOverrideVars,
  tokenOverrides,
} from "../dist/themes.stylex.js";
import {
  toast,
  toastAction,
  toastClose,
  toastDescription,
  toastRegion,
  toastTitle,
} from "../dist/toast.js";
import { toggle, toggleGroup } from "../dist/toggle.js";
import {
  colors,
  fonts,
  motion,
  radii,
  shadows,
} from "../dist/tokens.stylex.js";
import { tooltipArrow, tooltipContent } from "../dist/tooltip.js";
import {
  blockquote,
  h1,
  h2,
  h3,
  h4,
  inlineCode,
  large,
  lead,
  list,
  muted,
  p,
  small,
} from "../dist/typography.js";

const DIST_CSS_PATH = path.join(
  import.meta.dirname,
  "..",
  "dist",
  "styles.css"
);

const extractClasses = (classList: string | undefined): string[] =>
  (classList ?? "").split(/\s+/u).filter(Boolean);

const varNameOf = (token: string | stylex.StyleXVar<string>): string => {
  const name = /^var\((?<name>--[^,)]+)/u.exec(String(token))?.groups?.name;

  if (!name) {
    throw new Error(`Expected a StyleX var token, got: ${String(token)}`);
  }

  return name;
};

type ProbeRecipe = (options: CoatxExtraOptions) => CoatxAttrs;

const forwardsProbes = (
  result: CoatxAttrs,
  expectedStyle: readonly string[]
): result is CoatxAttrs & { class: string; style: string } => {
  const { class: className, style } = result;

  return (
    typeof className === "string" &&
    className.includes("extra-cls") &&
    typeof style === "string" &&
    expectedStyle.every((snippet) => style.includes(snippet))
  );
};

describe("coatx compiled CSS & recipes", () => {
  test("every recipe emits atomic classes present in dist/styles.css", async () => {
    const css = await readFile(DIST_CSS_PATH, "utf-8");

    const samples = [
      button(),
      button({ size: "xs", variant: "default" }),
      button({ size: "sm", variant: "destructive" }),
      button({ size: "lg", variant: "outline" }),
      button({ size: "icon", variant: "secondary" }),
      button({ size: "iconSm", variant: "ghost" }),
      button({ size: "iconLg", variant: "link" }),
      button({ disabled: true, invalid: true }),
      input(),
      input({ size: "sm" }),
      input({ disabled: true, invalid: true, size: "lg" }),
      inputGroup(),
      inputAddon(),
      textarea(),
      textarea({ disabled: true, invalid: true }),
      label(),
      label({ disabled: true, invalid: true }),
      field(),
      fieldLabel(),
      fieldDescription(),
      fieldError(),
      segmentedControl(),
      segmentedControl({
        disabled: true,
        fullWidth: true,
        orientation: "vertical",
      }),
      segmentedControlItem(),
      segmentedControlItem({ checked: true, size: "sm" }),
      segmentedControlItem({ disabled: true }),
      segmentedControlIndicator(),
      tabs(),
      tabs({ orientation: "vertical" }),
      tabsList(),
      tabsList({ variant: "line" }),
      tabsTab({ selected: true }),
      tabsTab({ disabled: true, selected: true, variant: "line" }),
      tabsPanel(),
      card(),
      cardHeader(),
      cardTitle(),
      cardDescription(),
      cardAction(),
      cardContent(),
      cardFooter(),
      badge(),
      badge({ variant: "secondary" }),
      badge({ variant: "destructive" }),
      badge({ variant: "outline" }),
      separator(),
      separator({ orientation: "vertical" }),
      checkbox(),
      checkbox({ checked: true }),
      checkbox({ disabled: true, indeterminate: true, invalid: true }),
      checkboxIndicator(),
      checkboxIndicator({ checked: false }),
      checkboxGroup(),
      checkboxGroup({ orientation: "horizontal" }),
      switchRoot(),
      switchRoot({ checked: true, size: "sm" }),
      switchRoot({ disabled: true }),
      switchThumb(),
      switchThumb({ checked: true }),
      switchThumb({ checked: true, size: "sm" }),
      radioGroup(),
      radioGroup({ orientation: "horizontal" }),
      radio(),
      radio({ checked: true }),
      radio({ disabled: true, invalid: true }),
      radioIndicator(),
      radioIndicator({ checked: false }),
      selectTrigger(),
      selectTrigger({ disabled: true, invalid: true, size: "sm" }),
      selectContent(),
      selectItem(),
      selectItem({ disabled: true, highlighted: true, selected: true }),
      selectGroup(),
      selectLabel(),
      selectSeparator(),
      selectValue(),
      selectValue({ placeholder: true }),
      slider(),
      slider({ disabled: true, orientation: "vertical" }),
      sliderTrack(),
      sliderTrack({ orientation: "vertical" }),
      sliderRange(),
      sliderRange({ orientation: "vertical" }),
      sliderThumb(),
      sliderThumb({ disabled: true }),
      toggle(),
      toggle({ pressed: true, size: "sm", variant: "outline" }),
      toggle({ disabled: true, size: "lg" }),
      toggleGroup(),
      toggleGroup({ orientation: "vertical" }),
      alert(),
      alert({ variant: "destructive" }),
      alertTitle(),
      alertDescription(),
      avatar(),
      avatar({ size: "sm" }),
      avatar({ size: "lg" }),
      avatarImage(),
      avatarFallback(),
      kbd(),
      kbdGroup(),
      progress(),
      progressTrack(),
      progressIndicator(),
      progressLabel(),
      progressValue(),
      scrollArea(),
      scrollAreaViewport(),
      scrollAreaScrollbar(),
      scrollAreaScrollbar({ orientation: "horizontal" }),
      scrollAreaThumb(),
      scrollAreaCorner(),
      skeleton(),
      tableContainer(),
      table(),
      tableHeader(),
      tableBody(),
      tableFooter(),
      tableRow(),
      tableRow({ selected: true }),
      tableHead(),
      tableCell(),
      tableCaption(),
      dialogBackdrop(),
      dialogContent(),
      dialogContent({ size: "sm" }),
      dialogContent({ size: "lg" }),
      dialogContent({ size: "xl" }),
      dialogHeader(),
      dialogFooter(),
      dialogTitle(),
      dialogDescription(),
      dialogClose(),
      sheetBackdrop(),
      sheetContent(),
      sheetContent({ side: "top" }),
      sheetContent({ side: "bottom" }),
      sheetContent({ side: "left" }),
      sheetHeader(),
      sheetFooter(),
      sheetTitle(),
      sheetDescription(),
      sheetClose(),
      popoverContent(),
      popoverArrow(),
      popoverTitle(),
      popoverDescription(),
      tooltipContent(),
      tooltipArrow(),
      hoverCardContent(),
      toastRegion(),
      toastRegion({ expanded: true, stacked: true }),
      toast(),
      toast({ variant: "destructive" }),
      toast({ variant: "error" }),
      toast({ variant: "info" }),
      toast({ variant: "loading" }),
      toast({
        expanded: true,
        front: false,
        stacked: true,
        variant: "success",
      }),
      toast({
        expanded: false,
        front: false,
        leaving: true,
        stacked: true,
        variant: "warning",
      }),
      toastTitle(),
      toastDescription(),
      toastAction(),
      toastClose(),
      menuContent(),
      menuItem(),
      menuItem({ destructive: true, highlighted: true, inset: true }),
      menuItem({ disabled: true, highlighted: true }),
      menuCheckboxItem(),
      menuCheckboxItem({ disabled: true, highlighted: true }),
      menuRadioItem({ highlighted: true }),
      menuLabel(),
      menuLabel({ inset: true }),
      menuSeparator(),
      menuShortcut(),
      menuSubTrigger(),
      menuSubTrigger({ disabled: true, inset: true, open: true }),
      menubar(),
      menubarTrigger(),
      menubarTrigger({ active: true }),
      accordion(),
      accordionItem(),
      accordionHeader(),
      accordionTrigger(),
      accordionTrigger({ disabled: true, open: true }),
      accordionContent(),
      accordionContent({ open: false }),
      command(),
      commandInputWrapper(),
      commandInput(),
      commandList(),
      commandEmpty(),
      commandGroup(),
      commandGroupHeading(),
      commandItem(),
      commandItem({ disabled: true, highlighted: true, selected: true }),
      commandSeparator(),
      commandShortcut(),
      pagination(),
      paginationContent(),
      paginationItem(),
      paginationLink(),
      paginationLink({ active: true, size: "default" }),
      paginationLink({ disabled: true }),
      paginationEllipsis(),
      breadcrumb(),
      breadcrumbList(),
      breadcrumbItem(),
      breadcrumbLink(),
      breadcrumbPage(),
      breadcrumbSeparator(),
      breadcrumbEllipsis(),
      buttonGroup(),
      buttonGroup({ orientation: "vertical" }),
      buttonGroupSeparator(),
      buttonGroupSeparator({ orientation: "horizontal" }),
      buttonGroupText(),
      inputOtp(),
      inputOtpGroup(),
      inputOtpSlot(),
      inputOtpSlot({ active: true, disabled: true, invalid: true }),
      inputOtpSeparator(),
      inputOtpCaret(),
      nativeSelectWrapper(),
      nativeSelect(),
      nativeSelect({ disabled: true, invalid: true, size: "sm" }),
      nativeSelectIcon(),
      calendar(),
      calendarHeader(),
      calendarHeading(),
      calendarNav(),
      calendarNavButton(),
      calendarGrid(),
      calendarWeekdays(),
      calendarWeekday(),
      calendarWeek(),
      calendarDay(),
      calendarDay({ selected: true, today: true }),
      calendarDay({
        disabled: true,
        outside: true,
        rangeEnd: true,
        rangeMiddle: true,
        rangeStart: true,
      }),
      combobox(),
      comboboxChips(),
      comboboxChip(),
      comboboxChipRemove(),
      comboboxInput(),
      comboboxContent(),
      comboboxList(),
      comboboxEmpty(),
      comboboxGroup(),
      comboboxLabel(),
      comboboxItem(),
      comboboxItem({ disabled: true, highlighted: true, selected: true }),
      navigationMenu(),
      navigationMenuList(),
      navigationMenuItem(),
      navigationMenuTrigger(),
      navigationMenuTrigger({ disabled: true, open: true }),
      navigationMenuContent(),
      navigationMenuLink(),
      navigationMenuLink({ active: true }),
      navigationMenuViewport(),
      navigationMenuIndicator(),
      sidebarProvider(),
      sidebar(),
      sidebar({ collapsed: true, side: "right", variant: "floating" }),
      sidebar({ variant: "inset" }),
      sidebarHeader(),
      sidebarContent(),
      sidebarFooter(),
      sidebarGroup(),
      sidebarGroupLabel(),
      sidebarMenu(),
      sidebarMenuItem(),
      sidebarMenuButton(),
      sidebarMenuButton({ active: true, size: "sm" }),
      sidebarMenuButton({ disabled: true, size: "lg" }),
      sidebarMenuBadge(),
      sidebarMenuSub(),
      sidebarSeparator(),
      sidebarRail(),
      sidebarInset(),
      sidebarTrigger(),
      resizablePanelGroup(),
      resizablePanelGroup({ direction: "vertical" }),
      resizablePanel(),
      resizableHandle(),
      resizableHandle({ direction: "vertical", dragging: true }),
      resizableHandleGrip(),
      resizableHandleGrip({ direction: "vertical" }),
      drawerBackdrop(),
      drawerContent(),
      drawerContent({ direction: "top" }),
      drawerContent({ direction: "left" }),
      drawerContent({ direction: "right" }),
      drawerHandle(),
      drawerHeader(),
      drawerFooter(),
      drawerTitle(),
      drawerDescription(),
      spinner(),
      spinner({ size: "sm" }),
      spinner({ size: "lg" }),
      empty(),
      emptyHeader(),
      emptyMedia(),
      emptyMedia({ variant: "icon" }),
      emptyTitle(),
      emptyDescription(),
      emptyContent(),
      carousel(),
      carouselViewport(),
      carouselViewport({ orientation: "vertical" }),
      carouselContent(),
      carouselContent({ orientation: "vertical" }),
      carouselItem(),
      carouselItem({ orientation: "vertical" }),
      carouselPrevious(),
      carouselNext(),
      carouselDots(),
      carouselDot(),
      carouselDot({ active: true }),
      aspectRatio(),
      aspectRatio({ ratio: "1/1" }),
      aspectRatio({ ratio: "4/3" }),
      aspectRatio({ ratio: "21/9" }),
      aspectRatio({ ratio: "3/2" }),
      aspectRatio({ ratio: "9/16" }),
      aspectRatioContent(),
      h1(),
      h2(),
      h3(),
      h4(),
      p(),
      lead(),
      large(),
      small(),
      muted(),
      blockquote(),
      inlineCode(),
      list(),
      itemGroup(),
      item(),
      item({
        interactive: true,
        selected: true,
        size: "sm",
        variant: "outline",
      }),
      item({ disabled: true, variant: "muted" }),
      itemMedia(),
      itemMedia({ variant: "icon" }),
      itemMedia({ variant: "image" }),
      itemContent(),
      itemTitle(),
      itemDescription(),
      itemActions(),
      itemSeparator(),
      chartContainer(),
      chartTooltip(),
      chartTooltipLabel(),
      chartTooltipItem(),
      chartTooltipIndicator(),
      chartTooltipIndicator({ indicator: "line", series: 2 }),
      chartTooltipIndicator({ indicator: "dashed", series: 3 }),
      chartLegend(),
      chartLegendItem(),
      chartLegendSwatch(),
      chartLegendSwatch({ series: 4 }),
      chartLegendSwatch({ series: 5 }),
      collapsible(),
      collapsibleTrigger(),
      collapsibleTrigger({ disabled: true, open: true }),
      collapsibleContent(),
      collapsibleContent({ open: false }),
      theme("light"),
      theme("dark"),
    ];

    for (const attrs of samples) {
      const classes = extractClasses(attrs.class);
      expect(classes.length).toBeGreaterThan(0);

      for (const cls of classes) {
        expect(css).toContain(`.${cls}`);
      }
    }
  });

  test("dist/styles.css contains no global element or universal resets", async () => {
    const css = await readFile(DIST_CSS_PATH, "utf-8");

    expect(css).not.toMatch(
      /(?:^|[}\n])\s*(?:\*|html|body|button|input)\s*\{/u
    );
  });

  test("dist/styles.css enforces motion, reduced-motion, and mobile-native UX rules", async () => {
    const css = await readFile(DIST_CSS_PATH, "utf-8");

    expect(css).toContain("@media (hover: hover) and (pointer: fine)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    expect(css).toContain("@media (pointer: coarse)");
    expect(css).toContain("@starting-style");
    expect(css).toContain("touch-action:manipulation");
    expect(css).toContain("overscroll-behavior:contain");
    expect(css).toContain("var(--transform-origin");
    expect(css).not.toMatch(/scale\(0\)/u);
  });

  test("themes emit distinct scoped classes and runtime token overrides match StyleX var names", () => {
    const light = theme("light");
    const dark = theme("dark");
    expect(light.class).toBeTruthy();
    expect(dark.class).toBeTruthy();
    expect(light.class).not.toBe(dark.class);

    const directDark = stylex.attrs(darkTheme);
    const directLight = stylex.attrs(lightTheme);
    expect(dark.class).toBe(directDark.class);
    expect(light.class).toBe(directLight.class);

    const primaryVar = /^var\((?<name>--[^,)]+)/u.exec(String(colors.primary))
      ?.groups?.name;

    const ringVar = /^var\((?<name>--[^,)]+)/u.exec(String(colors.ring))?.groups
      ?.name;

    expect(primaryVar).toBeTruthy();
    expect(ringVar).toBeTruthy();

    const scoped = theme("dark", {
      colors: {
        primary: "oklch(0.62 0.21 255)",
        ring: "oklch(0.62 0.21 255)",
      },
    });

    expect(scoped.class).toBe(dark.class);
    expect(scoped.style).toContain(`${primaryVar}:oklch(0.62 0.21 255)`);
    expect(scoped.style).toContain(`${ringVar}:oklch(0.62 0.21 255)`);
    expect(tokenOverrides({})).toBeUndefined();
  });

  test("merges extra class and inline style without dropping recipe classes", () => {
    const attrs = button({
      class: "my-btn",
      style: "margin-top:4px",
      variant: "outline",
    });

    expect(attrs.class).toContain("my-btn");
    expect(attrs.style).toBe("margin-top:4px");

    const defaultBtn = button({ variant: "default" });
    const destructiveBtn = button({ variant: "destructive" });
    expect(defaultBtn.class).not.toBe(destructiveBtn.class);

    // StyleX atomic composition overrides single properties cleanly.
    const composed = stylex.attrs(
      buttonStyles.base,
      buttonStyles.variantDefault,
      buttonStyles.variantDestructive
    );

    expect(composed.class).toBe(
      stylex.attrs(buttonStyles.base, buttonStyles.variantDestructive).class
    );
  });

  test("every exported recipe forwards extra class and style", () => {
    const excluded = {
      colors: true,
      darkTheme: true,
      fonts: true,
      lightTheme: true,
      motion: true,
      radii: true,
      shadows: true,
      theme: true,
      toAttrs: true,
      tokenOverrideVars: true,
      tokenOverrides: true,
    } as const;

    const failures: string[] = [];
    let probed = 0;

    for (const [name, value] of Object.entries(coatxIndex)) {
      if (Object.hasOwn(excluded, name) || name.endsWith("Styles")) {
        continue;
      }

      // SAFETY: every non-excluded dist export is a recipe taking CoatxExtraOptions and returning CoatxAttrs; a mismatch throws below and is recorded as a failure.
      const recipe = value as ProbeRecipe;
      probed += 1;

      let strResult: CoatxAttrs | undefined;

      try {
        strResult = recipe({ class: "extra-cls", style: "--probe:1" });
      } catch {
        strResult = undefined;
      }

      if (!strResult || !forwardsProbes(strResult, ["--probe:1"])) {
        failures.push(`${name}: string style not forwarded`);
      }

      let objResult: CoatxAttrs | undefined;

      try {
        objResult = recipe({
          class: "extra-cls",
          style: { "--probe": 1, marginTop: "2px" },
        });
      } catch {
        objResult = undefined;
      }

      if (
        !objResult ||
        !forwardsProbes(objResult, ["--probe:1", "margin-top:2px"])
      ) {
        failures.push(`${name}: object style not forwarded`);
      }
    }

    expect(probed).toBeGreaterThan(100);
    expect(failures).toEqual([]);
  });

  test("style parsing keeps data URLs, quotes, and colons intact", () => {
    const attrs = button({
      style: 'background-image:url("data:image/svg+xml;utf8,<svg/>");color:red',
    });

    expect(attrs.style).toContain(
      'background-image:url("data:image/svg+xml;utf8,<svg/>")'
    );
    expect(attrs.style).toContain("color:red");

    const colons = button({ style: "--slot:foo:bar;color:red" });
    expect(colons.style).toContain("--slot:foo:bar");
  });

  test("vendor prefixes round-trip between CSS and React forms", () => {
    const attrs = button({
      style: { msTransition: "all .2s", WebkitLineClamp: 2 },
    });

    expect(attrs.style).toContain("-ms-transition:all .2s");
    expect(attrs.style).toContain("-webkit-line-clamp:2");
    expect(reactProps(attrs).style).toMatchObject({
      WebkitLineClamp: "2",
      msTransition: "all .2s",
    });
  });

  test("merging never emits empty declarations and lets extra win", () => {
    expect(button({ style: ";--a:1;;--b:2;" }).style).toBe("--a:1;--b:2");
    expect(button({ style: ";" }).style).toBeUndefined();

    const primaryVar = varNameOf(colors.primary);

    const overridden = theme(
      "dark",
      { colors: { primary: "red" } },
      { style: { [primaryVar]: "blue" } }
    );

    expect(overridden.style).toContain(`${primaryVar}:blue`);
    expect((overridden.style ?? "").split(`${primaryVar}:`).length - 1).toBe(1);
  });

  test("theme supports every override group and radius derivation", () => {
    const grouped = theme("dark", {
      colors: { primary: "oklch(0.62 0.21 255)" },
      fonts: { sans: "Inter, sans-serif" },
      motion: { easeOut: "linear" },
      radii: { lg: "2rem" },
      shadows: { sm: "none" },
    });

    expect(grouped.style).toContain(
      `${varNameOf(colors.primary)}:oklch(0.62 0.21 255)`
    );
    expect(grouped.style).toContain(
      `${varNameOf(fonts.sans)}:Inter, sans-serif`
    );
    expect(grouped.style).toContain(`${varNameOf(motion.easeOut)}:linear`);
    expect(grouped.style).toContain(`${varNameOf(radii.lg)}:2rem`);
    expect(grouped.style).toContain(`${varNameOf(shadows.sm)}:none`);

    const lgVar = varNameOf(radii.lg);
    const derived = theme("light", { radius: "1rem" });

    expect(derived.style).toContain(`${lgVar}:1rem`);
    expect(derived.style).toContain(`${varNameOf(radii.xs)}:calc(1rem - 6px)`);
    expect(derived.style).toContain(`${varNameOf(radii.sm)}:calc(1rem - 4px)`);
    expect(derived.style).toContain(`${varNameOf(radii.md)}:calc(1rem - 2px)`);
    expect(derived.style).toContain(`${varNameOf(radii.xl)}:calc(1rem + 4px)`);

    // Explicit radii entries win over the derived values.
    const explicit = theme("light", {
      radii: { lg: "2rem" },
      radius: "1rem",
    });

    expect(explicit.style).toContain(`${lgVar}:2rem`);
    expect(explicit.style).toContain(`${varNameOf(radii.xs)}:calc(1rem - 6px)`);
    expect(tokenOverrides({})).toBeUndefined();
    expect(tokenOverrideVars({})).toBeUndefined();
  });

  test("reactProps adapts attrs to React props", () => {
    const attrs = button({ variant: "outline" });
    const props = reactProps(attrs);

    expect(props.className).toBe(attrs.class);
    expect(props.style).toBeUndefined();

    const styled = reactProps({
      class: "a b",
      style: "margin-top:2px;--probe:1",
    });

    expect(styled.className).toBe("a b");
    expect(styled.style).toMatchObject({ marginTop: "2px" });
    expect(styled.style).toHaveProperty("--probe", "1");

    expect(
      reactProps({
        style: 'background-image:url("data:image/svg+xml;utf8,<svg/>")',
      }).style
    ).toEqual({
      backgroundImage: 'url("data:image/svg+xml;utf8,<svg/>")',
    });

    expect(
      reactProps({
        style: "-ms-transition:all .2s;-webkit-line-clamp:2",
      }).style
    ).toEqual({ WebkitLineClamp: "2", msTransition: "all .2s" });

    expect(reactProps({})).toEqual({});
  });
});
