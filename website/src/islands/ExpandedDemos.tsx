import { Button } from "@ilha/ui-sdk/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@ilha/ui-sdk/collapsible";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from "@ilha/ui-sdk/otp-input";
import { Popover, PopoverContent, PopoverTrigger } from "@ilha/ui-sdk/popover";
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
  calendarNav,
  calendarNavButton,
  calendarWeek,
  calendarWeekday,
  calendarWeekdays,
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
  navigationMenuContent,
  navigationMenuItem,
  navigationMenuLink,
  navigationMenuList,
  navigationMenuTrigger,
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
import { colors } from "coatx/tokens";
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

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const CALENDAR_WEEKS = [
  [
    { day: 30, outside: true },
    { day: 1, outside: false },
    { day: 2, outside: false },
    { day: 3, outside: false },
    { day: 4, outside: false },
    { day: 5, outside: false },
    { day: 6, outside: false },
  ],
  [
    { day: 7, outside: false },
    { day: 8, outside: false },
    { day: 9, outside: false },
    { day: 10, outside: false },
    { day: 11, outside: false },
    { day: 12, outside: false },
    { day: 13, outside: false },
  ],
  [
    { day: 14, outside: false },
    { day: 15, outside: false },
    { day: 16, outside: false },
    { day: 17, outside: false },
    { day: 18, outside: false },
    { day: 19, outside: false },
    { day: 20, outside: false },
  ],
  [
    { day: 21, outside: false },
    { day: 22, outside: false },
    { day: 23, outside: false },
    { day: 24, outside: false },
    { day: 25, outside: false },
    { day: 26, outside: false },
    { day: 27, outside: false },
  ],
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
  const selectedDay = atom(12);

  return (
    <div {...calendar()}>
      <div {...calendarHeader()}>
        <button type="button" aria-label="Previous" {...calendarNavButton()}>
          ‹
        </button>
        <span {...calendarHeading()}>December 2026</span>
        <div {...calendarNav()}>
          <button type="button" aria-label="Next" {...calendarNavButton()}>
            ›
          </button>
        </div>
      </div>
      <div {...calendarGrid()}>
        <div {...calendarWeekdays()}>
          {WEEKDAYS.map((day) => (
            <span key={day} {...calendarWeekday()}>
              {day}
            </span>
          ))}
        </div>
        {CALENDAR_WEEKS.map((week, idx) => (
          <div key={idx} {...calendarWeek()}>
            {week.map((cell) => (
              <button
                key={`${idx}-${cell.day}`}
                type="button"
                {...calendarDay({
                  outside: cell.outside,
                  selected: !cell.outside && selectedDay() === cell.day,
                  today: !cell.outside && cell.day === 5,
                })}
                onclick={() => {
                  if (!cell.outside) {
                    selectedDay.set(cell.day);
                  }
                }}
              >
                {cell.day}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CarouselDemo() {
  const active = atom(0);
  const slides = [
    { desc: "Zero global CSS resets.", title: "Scoped Tokens" },
    { desc: "Deduplicated atomic StyleX rules.", title: "Compact CSS" },
    {
      desc: "Switch between class and className.",
      title: "Framework Agnostic",
    },
  ];

  const current = active();

  return (
    <div {...carousel()} style="max-width:360px">
      <div {...carouselViewport()}>
        <div {...carouselContent()}>
          <div {...carouselItem()}>
            <div style="border:1px solid oklch(0.5 0 0 / 0.18);border-radius:10px;padding:28px 44px;text-align:center">
              <div style="font-size:0.75rem;opacity:0.65;margin-bottom:4px">
                Slide {current + 1} / {slides.length}
              </div>
              <div style="font-weight:600;margin-bottom:4px">
                {slides[current]?.title}
              </div>
              <div style="font-size:0.8125rem;opacity:0.75">
                {slides[current]?.desc}
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label="Previous slide"
        disabled={current === 0}
        {...carouselPrevious()}
        onclick={() => active.update((n) => Math.max(0, n - 1))}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        disabled={current === slides.length - 1}
        {...carouselNext()}
        onclick={() => active.update((n) => Math.min(slides.length - 1, n + 1))}
      >
        ›
      </button>
      <div {...carouselDots()}>
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            {...carouselDot({ active: current === i })}
            onclick={() => active.set(i)}
          />
        ))}
      </div>
    </div>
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
  const query = atom("");
  const selected = atom<string[]>(["TypeScript", "StyleX"]);
  const options = ["TypeScript", "StyleX", "Ilha", "Astro", "Bun"];

  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(query().trim().toLowerCase())
  );

  const toggleOption = (opt: string) => {
    selected.update((curr) =>
      curr.includes(opt) ? curr.filter((x) => x !== opt) : [...curr, opt]
    );
  };

  return (
    <div {...combobox()} style="max-width:320px">
      <div {...comboboxChips()}>
        {selected().map((chip) => (
          <span key={chip} {...comboboxChip()}>
            {chip}
            <button
              type="button"
              aria-label={`Remove ${chip}`}
              {...comboboxChipRemove()}
              onclick={() => toggleOption(chip)}
            >
              ×
            </button>
          </span>
        ))}
        <input
          type="text"
          value={query()}
          placeholder="Filter stack..."
          {...comboboxInput()}
          oninput={(e) => query.set(e.currentTarget.value)}
        />
      </div>
      <div {...comboboxContent()}>
        <div {...comboboxList()}>
          {filtered.length === 0 ? (
            <div {...comboboxEmpty()}>No matching frameworks.</div>
          ) : (
            <div {...comboboxGroup()}>
              <div {...comboboxLabel()}>Frameworks & tools</div>
              {filtered.map((opt) => {
                const isSelected = selected().includes(opt);

                return (
                  <button
                    key={opt}
                    type="button"
                    {...comboboxItem({ selected: isSelected })}
                    onclick={() => toggleOption(opt)}
                  >
                    <span>{opt}</span>
                    <span style="margin-left:auto;opacity:0.75">
                      {isSelected ? "✓" : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function DatePickerDemo() {
  const day = atom(15);

  return (
    <Popover>
      <PopoverTrigger {...button({ variant: "outline" })}>
        Dec {day()}, 2026
      </PopoverTrigger>
      <PopoverContent {...popoverContent()} style="padding:8px;width:auto">
        <div {...calendar()} style="border:0;padding:4px">
          <div {...calendarHeader()}>
            <span {...calendarHeading()}>December 2026</span>
          </div>
          <div {...calendarGrid()}>
            <div {...calendarWeekdays()}>
              {WEEKDAYS.map((w) => (
                <span key={w} {...calendarWeekday()}>
                  {w}
                </span>
              ))}
            </div>
            {CALENDAR_WEEKS.map((week, idx) => (
              <div key={idx} {...calendarWeek()}>
                {week.map((cell) => (
                  <button
                    key={`${idx}-${cell.day}`}
                    type="button"
                    {...calendarDay({
                      outside: cell.outside,
                      selected: !cell.outside && day() === cell.day,
                      today: !cell.outside && cell.day === 5,
                    })}
                    onclick={() => {
                      if (!cell.outside) {
                        day.set(cell.day);
                      }
                    }}
                  >
                    {cell.day}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function DrawerDemo() {
  const open = atom(false);
  const direction = atom<DrawerDirection>("bottom");

  return (
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      {(["bottom", "right", "left", "top"] as const).map((dir) => (
        <Button
          key={dir}
          {...button({ size: "sm", variant: "outline" })}
          onclick={() => {
            direction.set(dir);
            open.set(true);
          }}
        >
          Open {dir}
        </Button>
      ))}
      {open() && (
        <>
          <div {...drawerBackdrop()} onclick={() => open.set(false)} />
          <div role="dialog" {...drawerContent({ direction: direction() })}>
            {(direction() === "bottom" || direction() === "top") && (
              <div {...drawerHandle()} />
            )}
            <div {...drawerHeader()}>
              <h3 {...drawerTitle()}>Move goal</h3>
              <p {...drawerDescription()}>
                Set your daily activity target in a mobile-native drawer.
              </p>
            </div>
            <div {...drawerFooter()}>
              <Button {...button()} onclick={() => open.set(false)}>
                Save goal
              </Button>
              <Button
                {...button({ variant: "outline" })}
                onclick={() => open.set(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </>
      )}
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
            Switch between class and className globally or per call.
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
  const openMenu = atom<"docs" | "components" | null>("docs");

  return (
    <nav aria-label="Main" {...navigationMenu()} style="min-height:150px">
      <ul {...navigationMenuList()}>
        <li {...navigationMenuItem()}>
          <button
            type="button"
            {...navigationMenuTrigger({ open: openMenu() === "docs" })}
            onclick={() =>
              openMenu.update((curr) => (curr === "docs" ? null : "docs"))
            }
          >
            Getting Started ▾
          </button>
          {openMenu() === "docs" && (
            <div {...navigationMenuContent()} style="width:240px">
              <a
                href="#install"
                {...navigationMenuLink({ active: true })}
                onclick={(e) => e.preventDefault()}
              >
                <strong>Installation</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Zero-compiler or StyleX mode
                </span>
              </a>
              <a
                href="#theming"
                {...navigationMenuLink()}
                onclick={(e) => e.preventDefault()}
              >
                <strong>Theming</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Scoped oklch light & dark palettes
                </span>
              </a>
            </div>
          )}
        </li>
        <li {...navigationMenuItem()}>
          <button
            type="button"
            {...navigationMenuTrigger({ open: openMenu() === "components" })}
            onclick={() =>
              openMenu.update((curr) =>
                curr === "components" ? null : "components"
              )
            }
          >
            Components ▾
          </button>
          {openMenu() === "components" && (
            <div {...navigationMenuContent()} style="width:220px">
              <a
                href="#resizable"
                {...navigationMenuLink()}
                onclick={(e) => e.preventDefault()}
              >
                <strong>Resizable</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Draggable split panels
                </span>
              </a>
            </div>
          )}
        </li>
      </ul>
    </nav>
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
