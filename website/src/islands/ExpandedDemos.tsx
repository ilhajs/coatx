import { Button } from "@ilha/ui-sdk/button";
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  type CalendarGridCell,
} from "@ilha/ui-sdk/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@ilha/ui-sdk/carousel";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@ilha/ui-sdk/collapsible";
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxValue,
} from "@ilha/ui-sdk/combobox";
import {
  DatePicker,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger,
} from "@ilha/ui-sdk/date-picker";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@ilha/ui-sdk/navigation-menu";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from "@ilha/ui-sdk/otp-input";
import {
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from "@ilha/ui-sdk/resizable";
import {
  aspectRatio,
  aspectRatioContent,
  type AspectRatioPreset,
} from "coatx/aspect-ratio";
import { badge } from "coatx/badge";
import { button } from "coatx/button";
import {
  buttonGroup,
  buttonGroupSeparator,
  buttonGroupText,
} from "coatx/button-group";
import {
  calendar,
  calendarDay,
  calendarGrid,
  calendarHeader,
  calendarHeading,
  calendarNavButton,
  calendarWeekday,
} from "coatx/calendar";
import {
  carousel,
  carouselContent,
  carouselDot,
  carouselDots,
  carouselItem,
  carouselNext,
  carouselPrevious,
  carouselViewport,
} from "coatx/carousel";
import {
  chartContainer,
  chartLegend,
  chartLegendItem,
  chartLegendSwatch,
  chartTooltip,
  chartTooltipIndicator,
  chartTooltipItem,
  chartTooltipLabel,
} from "coatx/chart";
import {
  collapsible,
  collapsibleContent,
  collapsibleTrigger,
} from "coatx/collapsible";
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
} from "coatx/combobox";
import {
  drawerBackdrop,
  drawerContent,
  drawerDescription,
  drawerFooter,
  drawerHandle,
  drawerHeader,
  drawerTitle,
  type DrawerDirection,
} from "coatx/drawer";
import {
  empty,
  emptyContent,
  emptyDescription,
  emptyHeader,
  emptyMedia,
  emptyTitle,
} from "coatx/empty";
import { input } from "coatx/input";
import {
  inputOtp,
  inputOtpGroup,
  inputOtpSeparator,
  inputOtpSlot,
} from "coatx/input-otp";
import {
  item,
  itemActions,
  itemContent,
  itemDescription,
  itemGroup,
  itemMedia,
  itemSeparator,
  itemTitle,
} from "coatx/item";
import {
  nativeSelect,
  nativeSelectIcon,
  nativeSelectWrapper,
} from "coatx/native-select";
import {
  navigationMenu,
  navigationMenuItem,
  navigationMenuLink,
  navigationMenuList,
  navigationMenuTrigger,
  navigationMenuViewport,
} from "coatx/navigation-menu";
import { popoverContent } from "coatx/popover";
import {
  resizableHandle,
  resizableHandleGrip,
  resizablePanel,
  resizablePanelGroup,
} from "coatx/resizable";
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
  sidebarProvider,
  sidebarSeparator,
  sidebarTrigger,
} from "coatx/sidebar";
import { spinner } from "coatx/spinner";
import { colors } from "coatx/tokens.stylex";
import {
  blockquote,
  h2,
  h3,
  inlineCode,
  lead,
  list,
  muted,
  p,
  small,
} from "coatx/typography";
import { atom } from "ilha";

const COMBOBOX_OPTIONS = [
  { label: "TypeScript", value: "ts" },
  { label: "StyleX", value: "stylex" },
  { label: "Ilha", value: "ilha" },
  { label: "Astro", value: "astro" },
  { label: "Bun", value: "bun" },
];

const CAROUSEL_SLIDES = [
  {
    desc: "Scoped oklch variables with zero global CSS resets.",
    title: "Scoped Tokens",
  },
  {
    desc: "Deduplicated atomic StyleX rules in 34.1 kB uncompressed.",
    title: "Compact CSS",
  },
  {
    desc: "One attrs shape everywhere — adapt to React with reactProps().",
    title: "Framework Agnostic",
  },
  {
    desc: "Native touch scroll-snap and keyboard arrow navigation.",
    title: "Real Carousel",
  },
];

export function AspectRatioDemo() {
  const ratio = atom<AspectRatioPreset>("16/9");
  const presets: AspectRatioPreset[] = ["16/9", "4/3", "1/1", "21/9"];

  return (
    <div style="display:flex;flex-direction:column;gap:12px;width:100%;max-width:360px">
      <div style="display:flex;gap:6px;justify-content:center">
        {presets.map((preset) => (
          <Button
            key={preset}
            {...button({
              size: "xs",
              variant: ratio() === preset ? "default" : "outline",
            })}
            onclick={() => ratio.set(preset)}
          >
            {preset}
          </Button>
        ))}
      </div>
      <div
        {...aspectRatio({ ratio: ratio() })}
        style="background:linear-gradient(135deg, oklch(0.62 0.16 250 / 0.25), oklch(0.65 0.19 41 / 0.25));border:1px solid oklch(0.5 0 0 / 0.2)"
      >
        <div
          {...aspectRatioContent()}
          style="display:flex;align-items:center;justify-content:center;font-weight:600;font-size:0.875rem"
        >
          {ratio()} frame
        </div>
      </div>
    </div>
  );
}

export function ButtonGroupDemo() {
  const active = atom("Week");

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
      <div {...buttonGroup()}>
        <span {...buttonGroupText()}>Range</span>
        {["Day", "Week", "Month"].map((unit) => (
          <Button
            key={unit}
            {...button({
              size: "sm",
              variant: active() === unit ? "default" : "outline",
            })}
            onclick={() => active.set(unit)}
          >
            {unit}
          </Button>
        ))}
      </div>
      <div {...buttonGroup()}>
        <Button {...button({ size: "sm", variant: "outline" })}>Archive</Button>
        <div {...buttonGroupSeparator()} />
        <Button {...button({ size: "sm", variant: "outline" })}>Report</Button>
        <div {...buttonGroupSeparator()} />
        <Button {...button({ size: "sm", variant: "outline" })}>Snooze</Button>
      </div>
    </div>
  );
}

export function CalendarDemo() {
  const selected = atom<string | null>("2026-12-12");

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
      <Calendar
        mode="single"
        defaultMonth="2026-12"
        today="2026-12-05"
        value={selected()}
        onValueChange={(next) =>
          selected.set(typeof next === "string" ? next : null)
        }
        {...calendar()}
      >
        <div {...calendarHeader()}>
          <CalendarPrevious
            aria-label="Previous month"
            {...calendarNavButton()}
          >
            ‹
          </CalendarPrevious>
          <CalendarHeading {...calendarHeading()} />
          <CalendarNext aria-label="Next month" {...calendarNavButton()}>
            ›
          </CalendarNext>
        </div>
        <CalendarGrid {...calendarGrid()}>
          <CalendarWeekdays>
            {(index: number) => (
              <CalendarWeekday index={index} {...calendarWeekday()} />
            )}
          </CalendarWeekdays>
          <CalendarWeeks>
            {(cell: CalendarGridCell) => (
              <CalendarDay
                value={cell.date}
                class={(s) =>
                  calendarDay({
                    disabled: s.disabled,
                    outside: s.outside,
                    rangeEnd: s.rangeEnd,
                    rangeMiddle: s.inRange && !s.rangeStart && !s.rangeEnd,
                    rangeStart: s.rangeStart,
                    selected: s.selected,
                    today: s.today,
                  }).class
                }
              />
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </Calendar>
      <span style="font-size:0.75rem;opacity:0.7">
        Selected: {selected() ?? "None"} (use arrow keys or ‹ › to change
        months)
      </span>
    </div>
  );
}

export function CarouselDemo() {
  return (
    <Carousel
      aria-label="CoatX highlights"
      slidesPerPage={1}
      {...carousel()}
      style="max-width:380px"
    >
      <CarouselViewport {...carouselViewport()}>
        <CarouselContent {...carouselContent()}>
          {CAROUSEL_SLIDES.map((slide, idx) => (
            <CarouselItem
              key={slide.title}
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
              {...carouselItem()}
            >
              <div style="border:1px solid oklch(0.5 0 0 / 0.18);border-radius:10px;padding:28px 48px;text-align:center">
                <div style="font-size:0.75rem;opacity:0.65;margin-bottom:4px">
                  Slide {idx + 1} / {CAROUSEL_SLIDES.length}
                </div>
                <div style="font-weight:600;margin-bottom:4px">
                  {slide.title}
                </div>
                <div style="font-size:0.8125rem;opacity:0.75">{slide.desc}</div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <CarouselPrevious aria-label="Previous slide" {...carouselPrevious()}>
        ‹
      </CarouselPrevious>
      <CarouselNext aria-label="Next slide" {...carouselNext()}>
        ›
      </CarouselNext>
      <CarouselIndicatorGroup aria-label="Slides" {...carouselDots()}>
        {CAROUSEL_SLIDES.map((slide, i) => (
          <CarouselIndicator
            key={slide.title}
            page={i}
            aria-label={`Go to slide ${i + 1}`}
            class={(s) => carouselDot({ active: s.current }).class}
          />
        ))}
      </CarouselIndicatorGroup>
    </Carousel>
  );
}

export function ChartDemo() {
  const hovered = atom(2);
  const data = [
    { desktop: 48, label: "Jan", mobile: 32 },
    { desktop: 74, label: "Feb", mobile: 46 },
    { desktop: 92, label: "Mar", mobile: 64 },
    { desktop: 66, label: "Apr", mobile: 52 },
    { desktop: 84, label: "May", mobile: 58 },
  ];
  const point = data[hovered()] ?? data[0];

  return (
    <div style="width:100%;max-width:420px;display:flex;flex-direction:column;gap:10px">
      <div {...chartContainer()}>
        <div style="display:grid;grid-template-columns:repeat(5, 1fr);gap:10px;align-items:end;height:140px;padding:8px 4px">
          {data.map((d, i) => (
            <button
              key={d.label}
              type="button"
              onmouseenter={() => hovered.set(i)}
              onfocus={() => hovered.set(i)}
              onclick={() => hovered.set(i)}
              style="display:flex;flex-direction:column;align-items:center;gap:6px;background:transparent;border:0;cursor:pointer;padding:0;color:inherit"
            >
              <div style="display:flex;align-items:end;gap:4px;height:108px">
                <div
                  style={`width:14px;height:${d.desktop}px;border-radius:4px 4px 0 0;background:${colors.chart1};opacity:${hovered() === i ? 1 : 0.72}`}
                />
                <div
                  style={`width:14px;height:${d.mobile}px;border-radius:4px 4px 0 0;background:${colors.chart2};opacity:${hovered() === i ? 1 : 0.72}`}
                />
              </div>
              <span style="font-size:0.75rem;opacity:0.7">{d.label}</span>
            </button>
          ))}
        </div>
        <div {...chartLegend()}>
          <span {...chartLegendItem()}>
            <span {...chartLegendSwatch({ series: 1 })} /> Desktop
          </span>
          <span {...chartLegendItem()}>
            <span {...chartLegendSwatch({ series: 2 })} /> Mobile
          </span>
        </div>
      </div>
      <div {...chartTooltip()} style="align-self:center">
        <div {...chartTooltipLabel()}>{point?.label} 2026</div>
        <div {...chartTooltipItem()}>
          <span style="display:inline-flex;align-items:center;gap:6px">
            <span {...chartTooltipIndicator({ indicator: "dot", series: 1 })} />
            Desktop
          </span>
          <strong>{point?.desktop}k</strong>
        </div>
        <div {...chartTooltipItem()}>
          <span style="display:inline-flex;align-items:center;gap:6px">
            <span
              {...chartTooltipIndicator({ indicator: "line", series: 2 })}
            />
            Mobile
          </span>
          <strong>{point?.mobile}k</strong>
        </div>
      </div>
    </div>
  );
}

export function CollapsibleDemo() {
  return (
    <div style="width:100%;max-width:340px">
      <Collapsible defaultOpen={true} {...collapsible()}>
        <CollapsibleTrigger
          class={(s) => collapsibleTrigger({ open: s.open }).class}
        >
          <span>@ilhajs/coatx starred packages</span>
          <span>Toggle</span>
        </CollapsibleTrigger>
        <div style="border:1px solid oklch(0.5 0 0 / 0.16);border-radius:8px;padding:8px 12px;font-size:0.875rem">
          coatx/styles.css
        </div>
        <CollapsiblePanel {...collapsibleContent()}>
          <div style="border:1px solid oklch(0.5 0 0 / 0.16);border-radius:8px;padding:8px 12px;font-size:0.875rem">
            @ilha/ui-sdk
          </div>
          <div style="border:1px solid oklch(0.5 0 0 / 0.16);border-radius:8px;padding:8px 12px;font-size:0.875rem">
            @stylexjs/stylex
          </div>
        </CollapsiblePanel>
      </Collapsible>
    </div>
  );
}

export function ComboboxDemo() {
  const picked = atom<string[]>(["ts", "stylex"]);

  const labelFor = (val: string) =>
    COMBOBOX_OPTIONS.find((o) => o.value === val)?.label ?? val;

  return (
    <div {...combobox()} style="max-width:340px">
      <Combobox
        multiple
        value={picked()}
        onValueChange={(next) => picked.set((next as string[]) ?? [])}
        itemToLabel={(v) => labelFor(String(v))}
      >
        <ComboboxChips {...comboboxChips()}>
          <ComboboxValue>
            {(state) =>
              (state.value as string[]).map((val, index) => (
                <ComboboxChip key={val} value={val} {...comboboxChip()}>
                  {state.labels[index]}
                  <ComboboxChipRemove
                    aria-label={`Remove ${state.labels[index]}`}
                    {...comboboxChipRemove()}
                  >
                    ×
                  </ComboboxChipRemove>
                </ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxInput
            aria-label="Filter stack"
            placeholder={picked().length ? "Add more..." : "Search stack..."}
            {...comboboxInput()}
          />
        </ComboboxChips>
        <ComboboxContent sideOffset={6} {...comboboxContent()}>
          <ComboboxEmpty {...comboboxEmpty()}>
            No matching frameworks.
          </ComboboxEmpty>
          <ComboboxList {...comboboxList()}>
            <ComboboxGroup {...comboboxGroup()}>
              <ComboboxGroupLabel {...comboboxLabel()}>
                Frameworks & tools
              </ComboboxGroupLabel>
              {COMBOBOX_OPTIONS.map((opt) => (
                <ComboboxItem
                  key={opt.value}
                  value={opt.value}
                  label={opt.label}
                  class={(s) =>
                    comboboxItem({
                      disabled: s.disabled,
                      highlighted: s.highlighted,
                      selected: s.selected,
                    }).class
                  }
                >
                  <span>{opt.label}</span>
                  <ComboboxItemIndicator style="margin-left:auto">
                    ✓
                  </ComboboxItemIndicator>
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

export function DatePickerDemo() {
  return (
    <DatePicker
      locale="en-US"
      defaultValue="2026-12-15"
      style="display:flex;flex-direction:column;gap:6px;width:100%;max-width:260px"
    >
      <div style="display:flex;gap:6px;align-items:center">
        <DatePickerInput aria-label="Event date" {...input({ size: "sm" })} />
        <DatePickerTrigger
          aria-label="Open calendar"
          {...button({ size: "iconSm", variant: "outline" })}
        >
          📅
        </DatePickerTrigger>
      </div>
      <DatePickerHint style="font-size:0.75rem;opacity:0.7">
        {(state) => `Type a date like ${state.example} or open the calendar`}
      </DatePickerHint>
      <DatePickerContent
        sideOffset={6}
        {...popoverContent()}
        style="padding:10px;width:auto"
      >
        <div {...calendarHeader()}>
          <CalendarPrevious
            aria-label="Previous month"
            {...calendarNavButton()}
          >
            ‹
          </CalendarPrevious>
          <CalendarHeading {...calendarHeading()} />
          <CalendarNext aria-label="Next month" {...calendarNavButton()}>
            ›
          </CalendarNext>
        </div>
        <CalendarGrid {...calendarGrid()}>
          <CalendarWeekdays>
            {(index: number) => (
              <CalendarWeekday index={index} {...calendarWeekday()} />
            )}
          </CalendarWeekdays>
          <CalendarWeeks>
            {(cell: CalendarGridCell) => (
              <CalendarDay
                value={cell.date}
                class={(s) =>
                  calendarDay({
                    disabled: s.disabled,
                    outside: s.outside,
                    selected: s.selected,
                    today: s.today,
                  }).class
                }
              />
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </DatePickerContent>
    </DatePicker>
  );
}

export function DrawerDemo() {
  const directions: DrawerDirection[] = ["bottom", "right", "left", "top"];

  return (
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      {directions.map((dir) => (
        <Drawer
          key={dir}
          side={dir}
          snapPoints={dir === "bottom" ? [0.5, 1] : undefined}
          defaultSnapPoint={dir === "bottom" ? 0.5 : undefined}
        >
          <DrawerTrigger {...button({ size: "sm", variant: "outline" })}>
            Open {dir}
          </DrawerTrigger>
          <DrawerBackdrop {...drawerBackdrop()} />
          <DrawerContent {...drawerContent({ direction: dir })}>
            {(dir === "bottom" || dir === "top") && (
              <DrawerHandle aria-label="Resize drawer" {...drawerHandle()} />
            )}
            <div {...drawerHeader()}>
              <DrawerTitle {...drawerTitle()}>Move goal ({dir})</DrawerTitle>
              <DrawerDescription {...drawerDescription()}>
                Real swipe/drag drawer via @ilha/ui-sdk/drawer with snap points,
                Escape dismiss, and focus trap.
              </DrawerDescription>
            </div>
            <div {...drawerFooter()}>
              <DrawerClose {...button()}>Save goal</DrawerClose>
              <DrawerClose {...button({ variant: "outline" })}>
                Cancel
              </DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}

export function EmptyDemo() {
  return (
    <div {...empty()} style="max-width:380px">
      <div {...emptyHeader()}>
        <div {...emptyMedia({ variant: "icon" })} aria-hidden="true">
          ✦
        </div>
        <h3 {...emptyTitle()}>No projects yet</h3>
        <p {...emptyDescription()}>
          Create your first workspace to manage tokens, themes, and deployments.
        </p>
      </div>
      <div {...emptyContent()}>
        <Button {...button({ size: "sm" })}>Create project</Button>
      </div>
    </div>
  );
}

export function InputOtpDemo() {
  return (
    <OTPInput
      maxLength={6}
      defaultValue="482"
      aria-label="One-time verification code"
      {...inputOtp()}
    >
      <OTPInputGroup {...inputOtpGroup()}>
        <OTPInputSlot
          index={0}
          class={(s) => inputOtpSlot({ active: s.active }).class}
        />
        <OTPInputSlot
          index={1}
          class={(s) => inputOtpSlot({ active: s.active }).class}
        />
        <OTPInputSlot
          index={2}
          class={(s) => inputOtpSlot({ active: s.active }).class}
        />
      </OTPInputGroup>
      <OTPInputSeparator {...inputOtpSeparator()}>-</OTPInputSeparator>
      <OTPInputGroup {...inputOtpGroup()}>
        <OTPInputSlot
          index={3}
          class={(s) => inputOtpSlot({ active: s.active }).class}
        />
        <OTPInputSlot
          index={4}
          class={(s) => inputOtpSlot({ active: s.active }).class}
        />
        <OTPInputSlot
          index={5}
          class={(s) => inputOtpSlot({ active: s.active }).class}
        />
      </OTPInputGroup>
    </OTPInput>
  );
}

export function ItemDemo() {
  const selected = atom("tokens");

  return (
    <div {...itemGroup()} style="max-width:400px">
      <div
        {...item({
          interactive: true,
          selected: selected() === "tokens",
          variant: "outline",
        })}
        onclick={() => selected.set("tokens")}
      >
        <div {...itemMedia({ variant: "icon" })} aria-hidden="true">
          ◈
        </div>
        <div {...itemContent()}>
          <div {...itemTitle()}>Design tokens</div>
          <p {...itemDescription()}>
            Semantic oklch colors, radii, shadows, and motion curves.
          </p>
        </div>
        <div {...itemActions()}>
          <span {...badge({ variant: "secondary" })}>v0.1</span>
        </div>
      </div>
      <hr {...itemSeparator()} />
      <div
        {...item({
          interactive: true,
          selected: selected() === "config",
          variant: "muted",
        })}
        onclick={() => selected.set("config")}
      >
        <div {...itemMedia({ variant: "icon" })} aria-hidden="true">
          ⚙
        </div>
        <div {...itemContent()}>
          <div {...itemTitle()}>Framework adapter</div>
          <p {...itemDescription()}>
            One attrs shape everywhere — adapt to React with reactProps().
          </p>
        </div>
        <div {...itemActions()}>
          <Button {...button({ size: "xs", variant: "outline" })}>Edit</Button>
        </div>
      </div>
    </div>
  );
}

export function NativeSelectDemo() {
  const value = atom("bun");

  return (
    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:260px">
      <div {...nativeSelectWrapper()}>
        <select
          aria-label="Runtime"
          value={value()}
          {...nativeSelect()}
          onchange={(e) => value.set(e.currentTarget.value)}
        >
          <option value="bun">Bun</option>
          <option value="node">Node.js</option>
          <option value="deno">Deno</option>
        </select>
        <span {...nativeSelectIcon()}>▾</span>
      </div>
      <div {...nativeSelectWrapper()}>
        <select aria-label="Compact select" {...nativeSelect({ size: "sm" })}>
          <option value="sm">Small size (sm)</option>
          <option value="default">Default size</option>
        </select>
        <span {...nativeSelectIcon()}>▾</span>
      </div>
    </div>
  );
}

export function NavigationMenuDemo() {
  const picked = atom("Hover or tab through triggers");

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;min-height:170px">
      <NavigationMenu aria-label="Main" delay={120} {...navigationMenu()}>
        <NavigationMenuList {...navigationMenuList()}>
          <NavigationMenuItem value="getting-started" {...navigationMenuItem()}>
            <NavigationMenuTrigger
              class={(s) => navigationMenuTrigger({ open: s.open }).class}
            >
              Getting Started ▾
            </NavigationMenuTrigger>
            <NavigationMenuContent style="width:260px;padding:8px">
              <NavigationMenuLink
                href="#install"
                current
                class={(s) => navigationMenuLink({ active: s.current }).class}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Installation");
                }}
              >
                <strong>Installation</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Zero-compiler or StyleX mode
                </span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#theming"
                class={(s) => navigationMenuLink({ active: s.current }).class}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Theming");
                }}
              >
                <strong>Theming</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Scoped oklch light & dark palettes
                </span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="components" {...navigationMenuItem()}>
            <NavigationMenuTrigger
              class={(s) => navigationMenuTrigger({ open: s.open }).class}
            >
              Components ▾
            </NavigationMenuTrigger>
            <NavigationMenuContent style="width:240px;padding:8px">
              <NavigationMenuLink
                href="#resizable"
                class={(s) => navigationMenuLink({ active: s.current }).class}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Resizable");
                }}
              >
                <strong>Resizable</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Draggable split panels
                </span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#toast"
                class={(s) => navigationMenuLink({ active: s.current }).class}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Toast");
                }}
              >
                <strong>Toast</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Stacked notifications & promises
                </span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport sideOffset={8} {...navigationMenuViewport()} />
      </NavigationMenu>
      <span style="font-size:0.75rem;opacity:0.7">{picked()}</span>
    </div>
  );
}

export function ResizableDemo() {
  return (
    <div style="width:100%;max-width:440px;height:180px;border:1px solid oklch(0.5 0 0 / 0.18);border-radius:10px;overflow:hidden">
      <Resizable orientation="horizontal" {...resizablePanelGroup()}>
        <ResizablePanel defaultSize={38} minSize={20} {...resizablePanel()}>
          <div style="display:flex;height:100%;align-items:center;justify-content:center;font-weight:600;font-size:0.875rem">
            Sidebar
          </div>
        </ResizablePanel>
        <ResizableHandle
          aria-label="Resize split view"
          class={(s) => resizableHandle({ dragging: s.dragging }).class}
        >
          <div {...resizableHandleGrip()}>⋮</div>
        </ResizableHandle>
        <ResizablePanel defaultSize={62} minSize={30} {...resizablePanel()}>
          <div style="display:flex;height:100%;align-items:center;justify-content:center;font-weight:600;font-size:0.875rem">
            Content
          </div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}

export function SidebarDemo() {
  const collapsed = atom(false);
  const activeItem = atom("Overview");

  return (
    <div
      {...sidebarProvider()}
      style="max-width:480px;height:240px;border:1px solid oklch(0.5 0 0 / 0.18);border-radius:10px;overflow:hidden"
    >
      <aside {...sidebar({ collapsed: collapsed() })}>
        <div {...sidebarHeader()}>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            {!collapsed() && (
              <span style="font-weight:600;font-size:0.875rem">coatx</span>
            )}
            <button
              type="button"
              aria-label="Toggle sidebar"
              {...sidebarTrigger()}
              onclick={() => collapsed.update((v) => !v)}
            >
              ☰
            </button>
          </div>
        </div>
        <div {...sidebarContent()}>
          <div {...sidebarGroup()}>
            {!collapsed() && <div {...sidebarGroupLabel()}>Workspace</div>}
            <ul {...sidebarMenu()}>
              {[
                { badge: "4", label: "Overview" },
                { badge: "51", label: "Components" },
                { badge: "", label: "Themes" },
              ].map((entry) => (
                <li key={entry.label} {...sidebarMenuItem()}>
                  <button
                    type="button"
                    {...sidebarMenuButton({
                      active: activeItem() === entry.label,
                    })}
                    onclick={() => activeItem.set(entry.label)}
                  >
                    <span>{collapsed() ? entry.label[0] : entry.label}</span>
                    {!collapsed() && entry.badge && (
                      <span {...sidebarMenuBadge()}>{entry.badge}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr {...sidebarSeparator()} />
        <div {...sidebarFooter()}>
          <span style="font-size:0.75rem;opacity:0.7">
            {collapsed() ? "v0" : "v0.1.0 · MIT"}
          </span>
        </div>
      </aside>
      <div {...sidebarInset()} style="padding:16px">
        <div style="font-weight:600;margin-bottom:4px">{activeItem()}</div>
        <div style="font-size:0.8125rem;opacity:0.75">
          Click the rail button to collapse or expand the sidebar.
        </div>
      </div>
    </div>
  );
}

export function SpinnerDemo() {
  return (
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px">
      <span
        role="status"
        aria-label="Small loading"
        {...spinner({ size: "sm" })}
      />
      <span role="status" aria-label="Loading" {...spinner()} />
      <span
        role="status"
        aria-label="Large loading"
        {...spinner({ size: "lg" })}
      />
      <Button {...button({ disabled: true, size: "sm" })} disabled>
        <span {...spinner({ size: "sm" })} /> Deploying...
      </Button>
    </div>
  );
}

export function TypographyDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:10px;max-width:460px;text-align:left">
      <h2 {...h2()}>Typography scale</h2>
      <p {...lead()}>
        Zero-reset semantic typography recipes from coatx/typography.
      </p>
      <p {...p()}>
        Use <code {...inlineCode()}>coatx/typography</code> for headings,
        paragraphs, and prose blocks without clobbering surrounding page styles.
      </p>
      <h3 {...h3()}>Highlights</h3>
      <ul {...list()}>
        <li>Balanced headings with tight tracking</li>
        <li>Inline code chips using monospace font tokens</li>
      </ul>
      <blockquote {...blockquote()}>
        "Good defaults should never leak outside the elements you opt in."
      </blockquote>
      <div style="display:flex;gap:12px;align-items:baseline">
        <small {...small()}>Small caption</small>
        <span {...muted()}>Muted helper copy</span>
      </div>
    </div>
  );
}
