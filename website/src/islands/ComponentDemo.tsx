import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ilha/ui-sdk/accordion";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ilha/ui-sdk/alert-dialog";
import { Avatar, AvatarFallback } from "@ilha/ui-sdk/avatar";
import { Button } from "@ilha/ui-sdk/button";
import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ilha/ui-sdk/command";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ilha/ui-sdk/dialog";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@ilha/ui-sdk/hover-card";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  MenuItem,
  MenuItemIndicator,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@ilha/ui-sdk/menu";
import { Menubar } from "@ilha/ui-sdk/menubar";
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
} from "@ilha/ui-sdk/pagination";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ilha/ui-sdk/popover";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ilha/ui-sdk/progress";
import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
import {
  ScrollArea,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ilha/ui-sdk/scroll-area";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ilha/ui-sdk/select";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ilha/ui-sdk/slider";
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ilha/ui-sdk/tabs";
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ilha/ui-sdk/toast";
import { Toggle, ToggleGroup } from "@ilha/ui-sdk/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import {
  accordion,
  accordionContent,
  accordionHeader,
  accordionItem,
  accordionTrigger,
} from "coatx/accordion";
import { alert, alertDescription, alertTitle } from "coatx/alert";
import { avatar, avatarFallback } from "coatx/avatar";
import { badge } from "coatx/badge";
import {
  breadcrumb,
  breadcrumbEllipsis,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbSeparator,
} from "coatx/breadcrumb";
import { button } from "coatx/button";
import {
  card,
  cardAction,
  cardContent,
  cardDescription,
  cardFooter,
  cardHeader,
  cardTitle,
} from "coatx/card";
import { checkbox, checkboxIndicator } from "coatx/checkbox";
import {
  command,
  commandEmpty,
  commandGroup,
  commandGroupHeading,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
  commandShortcut,
} from "coatx/command";
import {
  dialogBackdrop,
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogFooter,
  dialogHeader,
  dialogTitle,
} from "coatx/dialog";
import { field, fieldDescription, fieldError, fieldLabel } from "coatx/field";
import { hoverCardContent } from "coatx/hover-card";
import { input, inputAddon, inputGroup } from "coatx/input";
import { kbd, kbdGroup } from "coatx/kbd";
import { label } from "coatx/label";
import {
  menubar,
  menubarTrigger,
  menuCheckboxItem,
  menuContent,
  menuItem,
  menuSeparator,
  menuShortcut,
  menuSubTrigger,
} from "coatx/menu";
import {
  pagination,
  paginationContent,
  paginationEllipsis,
  paginationItem,
  paginationLink,
} from "coatx/pagination";
import {
  popoverContent,
  popoverDescription,
  popoverTitle,
} from "coatx/popover";
import {
  progress,
  progressIndicator,
  progressLabel,
  progressTrack,
  progressValue,
} from "coatx/progress";
import { radio, radioGroup, radioIndicator } from "coatx/radio";
import {
  scrollArea,
  scrollAreaScrollbar,
  scrollAreaThumb,
  scrollAreaViewport,
} from "coatx/scroll-area";
import {
  segmentedControl,
  segmentedControlItem,
} from "coatx/segmented-control";
import {
  selectContent,
  selectItem,
  selectTrigger,
  selectValue,
} from "coatx/select";
import { separator } from "coatx/separator";
import {
  sheetBackdrop,
  sheetClose,
  sheetContent,
  sheetDescription,
  sheetFooter,
  sheetHeader,
  sheetTitle,
  type SheetSide,
} from "coatx/sheet";
import { skeleton } from "coatx/skeleton";
import { slider, sliderRange, sliderThumb, sliderTrack } from "coatx/slider";
import { spinner } from "coatx/spinner";
import { switchRoot, switchThumb } from "coatx/switch";
import {
  table,
  tableBody,
  tableCaption,
  tableCell,
  tableContainer,
  tableHead,
  tableHeader,
  tableRow,
} from "coatx/table";
import { tabs, tabsList, tabsPanel, tabsTab } from "coatx/tabs";
import { textarea } from "coatx/textarea";
import { theme, type ColorTokenOverrides, type ThemeMode } from "coatx/themes";
import {
  toast,
  toastAction,
  toastClose,
  toastDescription,
  toastRegion,
  toastTitle,
} from "coatx/toast";
import { toggle, toggleGroup } from "coatx/toggle";
import { tooltipContent } from "coatx/tooltip";
import { atom, watch } from "ilha";
import type { JSX } from "ilha/jsx-runtime";

import {
  AspectRatioDemo,
  ButtonGroupDemo,
  CalendarDemo,
  CarouselDemo,
  ChartDemo,
  CollapsibleDemo,
  ComboboxDemo,
  DatePickerDemo,
  DrawerDemo,
  EmptyDemo,
  InputOtpDemo,
  ItemDemo,
  NativeSelectDemo,
  NavigationMenuDemo,
  ResizableDemo,
  SidebarDemo,
  SpinnerDemo,
  TypographyDemo,
} from "./ExpandedDemos";

export type DemoName =
  | "accordion"
  | "alert"
  | "aspect-ratio"
  | "avatar"
  | "badge"
  | "breadcrumb"
  | "button"
  | "button-group"
  | "calendar"
  | "card"
  | "carousel"
  | "chart"
  | "checkbox"
  | "collapsible"
  | "combobox"
  | "command"
  | "date-picker"
  | "dialog"
  | "drawer"
  | "empty"
  | "field"
  | "hero"
  | "hover-card"
  | "input"
  | "input-otp"
  | "item"
  | "kbd"
  | "label"
  | "menu"
  | "native-select"
  | "navigation-menu"
  | "pagination"
  | "popover"
  | "progress"
  | "radio"
  | "resizable"
  | "scroll-area"
  | "segmented-control"
  | "select"
  | "separator"
  | "sheet"
  | "sidebar"
  | "skeleton"
  | "slider"
  | "spinner"
  | "switch"
  | "table"
  | "tabs"
  | "textarea"
  | "theming"
  | "toast"
  | "toggle"
  | "tooltip"
  | "typography";

interface AccentPreset {
  id: string;
  label: string;
  swatch: string;
  light?: ColorTokenOverrides;
  dark?: ColorTokenOverrides;
}

const ACCENTS: AccentPreset[] = [
  { id: "neutral", label: "Neutral", swatch: "oklch(0.205 0 0)" },
  {
    id: "blue",
    label: "Blue",
    swatch: "oklch(0.58 0.22 258)",
    light: {
      primary: "oklch(0.55 0.22 258)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.62 0.2 258)",
    },
    dark: {
      primary: "oklch(0.66 0.2 255)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.66 0.2 255)",
    },
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "oklch(0.57 0.24 292)",
    light: {
      primary: "oklch(0.54 0.24 292)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.6 0.22 292)",
    },
    dark: {
      primary: "oklch(0.68 0.21 292)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.68 0.21 292)",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "oklch(0.59 0.16 155)",
    light: {
      primary: "oklch(0.54 0.16 155)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.6 0.15 155)",
    },
    dark: {
      primary: "oklch(0.69 0.16 155)",
      primaryForeground: "oklch(0.145 0 0)",
      ring: "oklch(0.69 0.16 155)",
    },
  },
  {
    id: "orange",
    label: "Orange",
    swatch: "oklch(0.65 0.2 42)",
    light: {
      primary: "oklch(0.62 0.2 42)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.66 0.19 42)",
    },
    dark: {
      primary: "oklch(0.71 0.18 44)",
      primaryForeground: "oklch(0.145 0 0)",
      ring: "oklch(0.71 0.18 44)",
    },
  },
];

function HeroDemo() {
  const plan = atom("studio");
  const notifications = atom(true);

  return (
    <div style="width:100%;max-width:440px">
      <div {...card()}>
        <div {...cardHeader()}>
          <h3 {...cardTitle()}>Workspace Preferences</h3>
          <p {...cardDescription()}>
            Styled with coatx recipes over @ilha/ui-sdk headless primitives.
          </p>
          <div {...cardAction()}>
            <span {...badge({ variant: "secondary" })}>v0.1</span>
          </div>
        </div>
        <div
          {...cardContent()}
          style="display:flex;flex-direction:column;gap:14px"
        >
          <div {...field()}>
            <label {...fieldLabel()} for="hero-name">
              Project name
            </label>
            <input
              id="hero-name"
              defaultValue="coatx-app"
              {...input({ size: "sm" })}
            />
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <span style="font-size:0.875rem;font-weight:500">Tier</span>
            <SegmentedControl
              aria-label="Tier"
              value={plan()}
              onValueChange={(v) => v && plan.set(v)}
              {...segmentedControl()}
            >
              <SegmentedControlItem
                value="hobby"
                class={(s) =>
                  segmentedControlItem({ checked: s.checked, size: "sm" }).class
                }
              >
                Hobby
              </SegmentedControlItem>
              <SegmentedControlItem
                value="studio"
                class={(s) =>
                  segmentedControlItem({ checked: s.checked, size: "sm" }).class
                }
              >
                Studio
              </SegmentedControlItem>
            </SegmentedControl>
          </div>
          <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer">
            <span style="font-size:0.875rem">Release notifications</span>
            <Switch
              checked={notifications()}
              onCheckedChange={(v) => notifications.set(v)}
              class={(s) => switchRoot({ checked: s.checked }).class}
            >
              <SwitchThumb
                class={(s) => switchThumb({ checked: s.checked }).class}
              />
            </Switch>
          </label>
        </div>
        <div {...cardFooter()} style="justify-content:flex-end;gap:8px">
          <Button {...button({ size: "sm", variant: "outline" })}>
            Cancel
          </Button>
          <Button {...button({ size: "sm", variant: "default" })}>
            Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function ButtonDemo() {
  const count = atom(0);

  return (
    <div style="display:flex;flex-direction:column;gap:12px;align-items:center">
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        <Button
          {...button({ variant: "default" })}
          onclick={() => count.update((n) => n + 1)}
        >
          Default {count() > 0 ? `(${count()})` : ""}
        </Button>
        <Button {...button({ variant: "secondary" })}>Secondary</Button>
        <Button {...button({ variant: "outline" })}>Outline</Button>
        <Button {...button({ variant: "ghost" })}>Ghost</Button>
        <Button {...button({ variant: "destructive" })}>Destructive</Button>
        <Button {...button({ variant: "link" })}>Link</Button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center">
        <Button {...button({ size: "xs", variant: "outline" })}>XS</Button>
        <Button {...button({ size: "sm", variant: "outline" })}>Small</Button>
        <Button {...button({ size: "default", variant: "outline" })}>
          Default
        </Button>
        <Button {...button({ size: "lg", variant: "outline" })}>Large</Button>
        <Button {...button({ disabled: true, variant: "default" })} disabled>
          Disabled
        </Button>
      </div>
    </div>
  );
}

function InputDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:340px">
      <input type="email" placeholder="you@ilha.build" {...input()} />
      <div {...inputGroup()}>
        <span {...inputAddon()}>https://</span>
        <input
          type="text"
          defaultValue="ilha.build"
          {...input({ size: "sm" })}
        />
      </div>
      <input
        type="text"
        defaultValue="invalid-value"
        aria-invalid="true"
        {...input({ invalid: true })}
      />
    </div>
  );
}

function TextareaDemo() {
  return (
    <div style="width:100%;max-width:360px">
      <textarea
        rows={3}
        placeholder="Describe your component tokens or layout..."
        {...textarea()}
      />
    </div>
  );
}

function LabelDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:8px;width:100%;max-width:300px">
      <label {...label()} for="demo-label-input">
        Display name
      </label>
      <input
        id="demo-label-input"
        placeholder="Ada Lovelace"
        {...input({ size: "sm" })}
      />
    </div>
  );
}

function FieldDemo() {
  const email = atom("hello@coatx.dev");
  const invalid = !email().includes("@");

  return (
    <div style="width:100%;max-width:340px">
      <div {...field()}>
        <label {...fieldLabel()} for="demo-field-email">
          Email address
        </label>
        <input
          id="demo-field-email"
          value={email()}
          oninput={(e) => email.set(e.currentTarget.value)}
          {...input({ invalid })}
        />
        {invalid ? (
          <p {...fieldError()}>Enter a valid email containing @.</p>
        ) : (
          <p {...fieldDescription()}>
            Clear the @ symbol to preview the invalid field state.
          </p>
        )}
      </div>
    </div>
  );
}

function CheckboxDemo() {
  const checked = atom(true);

  return (
    <label style="display:inline-flex;align-items:center;gap:10px;cursor:pointer;font-size:0.875rem">
      <Checkbox
        checked={checked()}
        onCheckedChange={(v) => checked.set(v === true)}
        class={(s) =>
          checkbox({ checked: s.checked, indeterminate: s.indeterminate }).class
        }
      >
        <CheckboxIndicator
          keepMounted
          class={(s) => checkboxIndicator({ checked: s.checked }).class}
        >
          ✓
        </CheckboxIndicator>
      </Checkbox>
      Enable scoped oklch tokens ({checked() ? "on" : "off"})
    </label>
  );
}

function SwitchDemo() {
  const on = atom(true);

  return (
    <div style="display:flex;align-items:center;gap:20px">
      <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:0.875rem">
        <Switch
          checked={on()}
          onCheckedChange={(v) => on.set(v)}
          class={(s) => switchRoot({ checked: s.checked }).class}
        >
          <SwitchThumb
            class={(s) => switchThumb({ checked: s.checked }).class}
          />
        </Switch>
        Default
      </label>
      <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:0.875rem">
        <Switch
          checked={on()}
          onCheckedChange={(v) => on.set(v)}
          class={(s) => switchRoot({ checked: s.checked, size: "sm" }).class}
        >
          <SwitchThumb
            class={(s) => switchThumb({ checked: s.checked, size: "sm" }).class}
          />
        </Switch>
        Small
      </label>
    </div>
  );
}

function RadioDemo() {
  const mode = atom("css");

  return (
    <RadioGroup
      aria-label="Distribution mode"
      value={mode()}
      onValueChange={(v) => v && mode.set(v)}
      {...radioGroup()}
    >
      {[
        { id: "css", label: "Zero-compiler CSS (coatx/styles.css)" },
        { id: "stylex", label: "Compiled StyleX composition" },
      ].map((opt) => (
        <label
          key={opt.id}
          style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:0.875rem"
        >
          <Radio
            value={opt.id}
            class={(s) => radio({ checked: s.checked }).class}
          >
            <RadioIndicator
              keepMounted
              class={(s) => radioIndicator({ checked: s.checked }).class}
            />
          </Radio>
          {opt.label}
        </label>
      ))}
    </RadioGroup>
  );
}

function SelectDemo() {
  return (
    <Select defaultValue="vega">
      <SelectTrigger aria-label="Preset" {...selectTrigger()}>
        <SelectValue {...selectValue()} />
      </SelectTrigger>
      <SelectContent {...selectContent()}>
        <SelectList>
          {[
            { id: "vega", label: "Neutral / Vega" },
            { id: "slate", label: "Slate" },
            { id: "zinc", label: "Zinc" },
          ].map((item) => (
            <SelectItem
              key={item.id}
              value={item.id}
              class={(s) =>
                selectItem({ highlighted: s.highlighted, selected: s.selected })
                  .class
              }
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectList>
      </SelectContent>
    </Select>
  );
}

function SliderDemo() {
  const val = atom(62);

  return (
    <div style="display:flex;flex-direction:column;gap:8px;width:100%;max-width:300px">
      <div style="display:flex;justify-content:space-between;font-size:0.8125rem">
        <span>Opacity</span>
        <span>{val()}%</span>
      </div>
      <Slider
        value={val()}
        onValueChange={(v) => val.set(v as number)}
        {...slider()}
      >
        <SliderControl style="width:100%;padding:6px 0;cursor:pointer">
          <SliderTrack {...sliderTrack()}>
            <SliderIndicator {...sliderRange()} />
            <SliderThumb aria-label="Opacity" {...sliderThumb()} />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}

function ToggleDemo() {
  const active = atom<string[]>(["bold"]);

  return (
    <ToggleGroup
      multiple
      aria-label="Formatting"
      value={active()}
      onValueChange={(v) => active.set(v)}
      {...toggleGroup()}
    >
      {["bold", "italic", "underline"].map((mark) => (
        <Toggle
          key={mark}
          value={mark}
          class={(s) =>
            toggle({ pressed: s.pressed, variant: "outline" }).class
          }
        >
          {mark[0]?.toUpperCase()}
          {mark.slice(1)}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

function SegmentedControlDemo() {
  const view = atom("grid");

  return (
    <SegmentedControl
      aria-label="Layout view"
      value={view()}
      onValueChange={(v) => v && view.set(v)}
      {...segmentedControl()}
    >
      {["list", "grid", "board"].map((opt) => (
        <SegmentedControlItem
          key={opt}
          value={opt}
          class={(s) => segmentedControlItem({ checked: s.checked }).class}
        >
          {opt[0]?.toUpperCase()}
          {opt.slice(1)}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}

function CardDemo() {
  return (
    <div style="width:100%;max-width:360px">
      <div {...card()}>
        <div {...cardHeader()}>
          <h3 {...cardTitle()}>Deploy preview</h3>
          <p {...cardDescription()}>
            Ship atomic CSS without bundling a compiler plugin.
          </p>
        </div>
        <div {...cardContent()}>
          <p style="margin:0;font-size:0.875rem">
            dist/styles.css is 42.3 kB uncompressed across all 51 modules.
          </p>
        </div>
        <div {...cardFooter()} style="justify-content:flex-end;gap:8px">
          <Button {...button({ size: "sm", variant: "ghost" })}>Inspect</Button>
          <Button {...button({ size: "sm" })}>Deploy</Button>
        </div>
      </div>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      <span {...badge()}>Default</span>
      <span {...badge({ variant: "secondary" })}>Secondary</span>
      <span {...badge({ variant: "outline" })}>Outline</span>
      <span {...badge({ variant: "destructive" })}>Destructive</span>
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div style="width:100%;max-width:300px">
      <div style="font-size:0.875rem;font-weight:500">coatx</div>
      <p style="margin:4px 0 12px;font-size:0.8125rem;opacity:0.75">
        shadcn/ui tokens and recipes ported to StyleX.
      </p>
      <div {...separator()} />
      <div style="display:flex;align-items:center;gap:12px;height:20px;margin-top:12px;font-size:0.8125rem">
        <span>Docs</span>
        <div {...separator({ orientation: "vertical" })} />
        <span>Components</span>
        <div {...separator({ orientation: "vertical" })} />
        <span>Sink</span>
      </div>
    </div>
  );
}

function AlertDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:420px">
      <div {...alert()}>
        <p {...alertTitle()}>Dual-mode build</p>
        <p {...alertDescription()}>
          Import coatx/styles.css for zero-compiler apps or compose StyleX maps
          directly.
        </p>
      </div>
      <div {...alert({ variant: "destructive" })}>
        <p {...alertTitle()}>Missing stylesheet</p>
        <p {...alertDescription()}>
          Include coatx/styles.css once at your application root.
        </p>
      </div>
    </div>
  );
}

function AvatarDemo() {
  return (
    <div style="display:flex;align-items:center;gap:12px">
      <Avatar {...avatar({ size: "sm" })}>
        <AvatarFallback {...avatarFallback()}>SM</AvatarFallback>
      </Avatar>
      <Avatar {...avatar({ size: "default" })}>
        <AvatarFallback {...avatarFallback()}>CX</AvatarFallback>
      </Avatar>
      <Avatar {...avatar({ size: "lg" })}>
        <AvatarFallback {...avatarFallback()}>LG</AvatarFallback>
      </Avatar>
    </div>
  );
}

function KbdDemo() {
  return (
    <div style="display:flex;align-items:center;gap:16px">
      <span {...kbdGroup()}>
        <kbd {...kbd()}>⌘</kbd>
        <kbd {...kbd()}>K</kbd>
      </span>
      <span {...kbdGroup()}>
        <kbd {...kbd()}>⇧</kbd>
        <kbd {...kbd()}>⌘</kbd>
        <kbd {...kbd()}>P</kbd>
      </span>
      <kbd {...kbd()}>Esc</kbd>
    </div>
  );
}

function ProgressDemo() {
  const pct = atom(68);

  return (
    <div style="display:flex;flex-direction:column;gap:12px;width:100%;max-width:340px">
      <Progress value={pct()} max={100} {...progress()}>
        <div style="display:flex;justify-content:space-between">
          <ProgressLabel {...progressLabel()}>Compiling StyleX</ProgressLabel>
          <ProgressValue {...progressValue()} />
        </div>
        <ProgressTrack {...progressTrack()}>
          <ProgressIndicator {...progressIndicator()} />
        </ProgressTrack>
      </Progress>
      <div style="display:flex;gap:8px">
        <Button
          {...button({ size: "xs", variant: "outline" })}
          onclick={() => pct.update((v) => Math.max(0, v - 15))}
        >
          -15%
        </Button>
        <Button
          {...button({ size: "xs", variant: "outline" })}
          onclick={() => pct.update((v) => Math.min(100, v + 15))}
        >
          +15%
        </Button>
      </div>
    </div>
  );
}

function ScrollAreaDemo() {
  return (
    <ScrollArea
      {...scrollArea()}
      style="height:140px;width:100%;max-width:300px;border:1px solid currentColor;border-radius:8px"
    >
      <ScrollAreaViewport {...scrollAreaViewport()} style="padding:12px">
        {Array.from({ length: 12 }, (_, idx) => (
          <div
            key={idx}
            style="padding:6px 0;font-size:0.875rem;border-bottom:1px solid oklch(0.5 0 0 / 0.15)"
          >
            coatx module #{idx + 1}
          </div>
        ))}
      </ScrollAreaViewport>
      <ScrollAreaScrollbar
        orientation="vertical"
        {...scrollAreaScrollbar({ orientation: "vertical" })}
      >
        <ScrollAreaThumb {...scrollAreaThumb()} />
      </ScrollAreaScrollbar>
    </ScrollArea>
  );
}

function SkeletonDemo() {
  return (
    <div style="display:flex;align-items:center;gap:12px;width:100%;max-width:300px">
      <div
        {...skeleton()}
        style="width:40px;height:40px;border-radius:9999px"
      />
      <div style="display:flex;flex-direction:column;gap:8px;flex:1">
        <div {...skeleton()} style="height:14px;width:75%" />
        <div {...skeleton()} style="height:12px;width:50%" />
      </div>
    </div>
  );
}

function TableDemo() {
  const selected = atom("styles.css");
  const rows = [
    { file: "styles.css", kind: "Atomic CSS", size: "42.3 kB" },
    { file: "tokens.stylex", kind: "VarGroup", size: "1.5 kB" },
    { file: "themes.stylex", kind: "Light / Dark", size: "2.1 kB" },
  ];

  return (
    <div {...tableContainer()} style="max-width:460px">
      <table {...table()}>
        <caption {...tableCaption()}>
          Click any row to toggle selection.
        </caption>
        <thead {...tableHeader()}>
          <tr {...tableRow()}>
            <th {...tableHead()}>Export</th>
            <th {...tableHead()}>Kind</th>
            <th {...tableHead()}>Size</th>
          </tr>
        </thead>
        <tbody {...tableBody()}>
          {rows.map((r) => (
            <tr
              key={r.file}
              {...tableRow({ selected: selected() === r.file })}
              style="cursor:pointer"
              onclick={() => selected.set(r.file)}
            >
              <td {...tableCell()}>{r.file}</td>
              <td {...tableCell()}>{r.kind}</td>
              <td {...tableCell()}>{r.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DialogDemo() {
  const status = atom("Ready");

  return (
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px">
      <Dialog>
        <DialogTrigger {...button({ variant: "outline" })}>
          Open dialog
        </DialogTrigger>
        <DialogBackdrop {...dialogBackdrop()} />
        <DialogContent {...dialogContent({ size: "sm" })}>
          <div {...dialogHeader()}>
            <DialogTitle {...dialogTitle()}>Edit profile</DialogTitle>
            <DialogDescription {...dialogDescription()}>
              Press Escape or click outside to close this modal dialog.
            </DialogDescription>
          </div>
          <div {...dialogFooter()}>
            <DialogClose {...button({ size: "sm", variant: "outline" })}>
              Cancel
            </DialogClose>
            <DialogClose
              {...button({ size: "sm" })}
              onclick={() => status.set("Profile saved")}
            >
              Save changes
            </DialogClose>
          </div>
          <DialogClose aria-label="Close" {...dialogClose()}>
            ×
          </DialogClose>
        </DialogContent>
      </Dialog>

      <AlertDialog
        onOpenChange={(open, details) => {
          if (!open && details.reason === "action") {
            status.set("Workspace deleted");
          }
        }}
      >
        <AlertDialogTrigger {...button({ variant: "destructive" })}>
          Alert dialog
        </AlertDialogTrigger>
        <AlertDialogBackdrop {...dialogBackdrop()} />
        <AlertDialogContent {...dialogContent({ size: "sm" })}>
          <div {...dialogHeader()}>
            <AlertDialogTitle {...dialogTitle()}>
              Are you absolutely sure?
            </AlertDialogTitle>
            <AlertDialogDescription {...dialogDescription()}>
              Alert dialogs require an explicit choice and cannot be dismissed
              by clicking the backdrop.
            </AlertDialogDescription>
          </div>
          <div {...dialogFooter()}>
            <AlertDialogClose {...button({ size: "sm", variant: "outline" })}>
              Cancel
            </AlertDialogClose>
            <AlertDialogClose
              action={() => status.set("Workspace deleted")}
              {...button({ size: "sm", variant: "destructive" })}
            >
              Continue
            </AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      <span style="font-size:0.75rem;opacity:0.7">{status()}</span>
    </div>
  );
}

function SheetDemo() {
  const sides: SheetSide[] = ["left", "right", "top", "bottom"];

  return (
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      {sides.map((s) => (
        <Drawer key={s} side={s}>
          <DrawerTrigger {...button({ size: "sm", variant: "outline" })}>
            Open {s}
          </DrawerTrigger>
          <DrawerBackdrop {...sheetBackdrop()} />
          <DrawerContent {...sheetContent({ side: s })}>
            <div {...sheetHeader()}>
              <DrawerTitle {...sheetTitle()}>Sheet ({s})</DrawerTitle>
              <DrawerDescription {...sheetDescription()}>
                Real modal sheet via @ilha/ui-sdk/drawer with Escape, focus
                trap, and backdrop dismiss.
              </DrawerDescription>
            </div>
            <div {...sheetFooter()}>
              <DrawerClose {...button({ size: "sm" })}>Done</DrawerClose>
            </div>
            <DrawerClose aria-label="Close" {...sheetClose()}>
              ×
            </DrawerClose>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger {...button({ variant: "outline" })}>
        Open popover
      </PopoverTrigger>
      <PopoverContent {...popoverContent()}>
        <PopoverTitle {...popoverTitle()}>Token scope</PopoverTitle>
        <PopoverDescription {...popoverDescription()}>
          Popovers automatically inherit the active coatx theme variables.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}

function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger {...button({ variant: "outline" })}>
        Hover or focus me
      </TooltipTrigger>
      <TooltipContent {...tooltipContent()}>
        Zero global CSS reset
      </TooltipContent>
    </Tooltip>
  );
}

function HoverCardDemo() {
  return (
    <HoverCard delay={200}>
      <HoverCardTrigger
        href="#coatx"
        {...button({ size: "sm", variant: "link" })}
        onclick={(e: MouseEvent) => e.preventDefault()}
      >
        Hover or focus @ilhajs/coatx
      </HoverCardTrigger>
      <HoverCardContent sideOffset={8} {...hoverCardContent()}>
        <div style="font-weight:600;margin-bottom:4px">coatx</div>
        <p style="margin:0;font-size:0.8125rem;opacity:0.75">
          Framework-neutral shadcn/ui styling ported to StyleX. Opens on hover
          or keyboard focus rest.
        </p>
      </HoverCardContent>
    </HoverCard>
  );
}

function ToastDemo() {
  const toaster = atom.lazy(() => ({
    send: createToaster({ duration: 5000 }),
  }));
  const note = atom("Click any button to trigger a live toast.");

  watch.once(() => () => {
    toaster().send.dismiss();
  });

  const showDefault = () => {
    const id = toaster().send("Event created", {
      action: {
        dismiss: true,
        label: "Undo",
        onAction: () => {
          note.set("Undid event creation.");
          toaster().send.dismiss(id);
        },
      },
      description: "Sunday, December 3 at 9:00 AM",
    });
    note.set("Toast shown (hover to pause, swipe or press × to dismiss).");
  };

  const showPromise = () => {
    note.set("Running async promise toast...");
    toaster().send.promise(
      new Promise<{ name: string }>((resolve) => {
        setTimeout(() => resolve({ name: "Event" }), 1400);
      }),
      {
        error: "Could not create event.",
        loading: "Creating event…",
        success: (data) => {
          note.set(`${data.name} created.`);

          return `${data.name} created.`;
        },
      }
    );
  };

  const renderBadge = (type: string) => {
    if (type === "loading") {
      return <span aria-hidden="true" {...spinner({ size: "sm" })} />;
    }
    if (type === "success") {
      return <span aria-hidden="true">✓</span>;
    }
    if (type === "info") {
      return <span aria-hidden="true">ℹ</span>;
    }
    if (type === "warning") {
      return <span aria-hidden="true">⚠</span>;
    }
    if (type === "error") {
      return <span aria-hidden="true">✕</span>;
    }

    return null;
  };

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:12px">
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        <Button
          {...button({ size: "sm", variant: "outline" })}
          onclick={showDefault}
        >
          Show Toast
        </Button>
        <Button
          {...button({ size: "sm", variant: "outline" })}
          onclick={() =>
            toaster().send.success("Event has been created.", {
              description: "Synced across all devices.",
            })
          }
        >
          Success
        </Button>
        <Button
          {...button({ size: "sm", variant: "outline" })}
          onclick={() =>
            toaster().send.info("Arrive 10 minutes before the event.")
          }
        >
          Info
        </Button>
        <Button
          {...button({ size: "sm", variant: "outline" })}
          onclick={() =>
            toaster().send.warning("The event cannot start before 8:00 AM.")
          }
        >
          Warning
        </Button>
        <Button
          {...button({ size: "sm", variant: "outline" })}
          onclick={() =>
            toaster().send.error("The event could not be created.", {
              priority: "assertive",
            })
          }
        >
          Error
        </Button>
        <Button {...button({ size: "sm" })} onclick={showPromise}>
          Promise
        </Button>
      </div>
      <span style="font-size:0.75rem;opacity:0.7">{note()}</span>

      <ToastRegion
        toaster={toaster().send}
        side="bottom"
        align="end"
        maxVisible={3}
        class={(s) =>
          toastRegion({ expanded: s.expanded, stacked: true }).class
        }
      >
        {(_data, item) => (
          <Toast
            class={(s) =>
              toast({
                expanded: s.expanded,
                front: s.front,
                leaving: s.leaving,
                stacked: true,
                variant: s.type,
              }).class
            }
          >
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1">
              {renderBadge(item.toast.type)}
              <div style="min-width:0">
                <ToastTitle {...toastTitle()} />
                <ToastDescription {...toastDescription()} />
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
              {item.toast.action && <ToastAction {...toastAction()} />}
              <ToastClose aria-label="Dismiss" {...toastClose()}>
                ×
              </ToastClose>
            </div>
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
}

function TabsDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:18px;width:100%;max-width:380px">
      <Tabs defaultValue="account" {...tabs()}>
        <TabsList {...tabsList()}>
          <TabsTab
            value="account"
            class={(s) => tabsTab({ selected: s.selected }).class}
          >
            Account
          </TabsTab>
          <TabsTab
            value="tokens"
            class={(s) => tabsTab({ selected: s.selected }).class}
          >
            Tokens
          </TabsTab>
        </TabsList>
        <TabsPanel value="account" {...tabsPanel()}>
          Default pill-style tabs from coatx/tabs.
        </TabsPanel>
        <TabsPanel value="tokens" {...tabsPanel()}>
          Override colors via theme(mode, overrides).
        </TabsPanel>
      </Tabs>

      <Tabs defaultValue="css" {...tabs()}>
        <TabsList {...tabsList({ variant: "line" })}>
          <TabsTab
            value="css"
            class={(s) =>
              tabsTab({ selected: s.selected, variant: "line" }).class
            }
          >
            Zero-compiler
          </TabsTab>
          <TabsTab
            value="stylex"
            class={(s) =>
              tabsTab({ selected: s.selected, variant: "line" }).class
            }
          >
            StyleX
          </TabsTab>
        </TabsList>
        <TabsPanel value="css" {...tabsPanel()}>
          Line-variant tabs with bottom active indicator.
        </TabsPanel>
        <TabsPanel value="stylex" {...tabsPanel()}>
          Compose directly with tabsStyles in StyleX apps.
        </TabsPanel>
      </Tabs>
    </div>
  );
}

function MenuDemo() {
  const last = atom("None");
  const showToolbar = atom(true);

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
      <Menubar aria-label="Editor" {...menubar()}>
        <Menu>
          <MenuTrigger class={(s) => menubarTrigger({ active: s.open }).class}>
            File
          </MenuTrigger>
          <MenuContent {...menuContent()}>
            <MenuItem
              onSelect={() => last.set("New tab")}
              class={(s) => menuItem({ highlighted: s.highlighted }).class}
            >
              New Tab <MenuShortcut {...menuShortcut()}>⌘T</MenuShortcut>
            </MenuItem>
            <MenuSub>
              <MenuSubTrigger
                class={(s) => menuSubTrigger({ open: s.open }).class}
              >
                Share <span style="margin-left:auto">›</span>
              </MenuSubTrigger>
              <MenuSubContent {...menuContent()}>
                <MenuItem
                  onSelect={() => last.set("Copy link")}
                  class={(s) => menuItem({ highlighted: s.highlighted }).class}
                >
                  Copy link
                </MenuItem>
                <MenuItem
                  onSelect={() => last.set("Email")}
                  class={(s) => menuItem({ highlighted: s.highlighted }).class}
                >
                  Email
                </MenuItem>
              </MenuSubContent>
            </MenuSub>
            <MenuSeparator {...menuSeparator()} />
            <MenuItem
              onSelect={() => last.set("Print")}
              class={(s) => menuItem({ highlighted: s.highlighted }).class}
            >
              Print <MenuShortcut {...menuShortcut()}>⌘P</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>

        <Menu>
          <MenuTrigger class={(s) => menubarTrigger({ active: s.open }).class}>
            View
          </MenuTrigger>
          <MenuContent {...menuContent()}>
            <MenuCheckboxItem
              checked={showToolbar()}
              onCheckedChange={(v) => showToolbar.set(v)}
              class={(s) =>
                menuCheckboxItem({ highlighted: s.highlighted }).class
              }
            >
              <MenuItemIndicator style="position:absolute;left:8px">
                ✓
              </MenuItemIndicator>
              Always Show Toolbar
            </MenuCheckboxItem>
          </MenuContent>
        </Menu>
      </Menubar>

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px">
        <Menu>
          <MenuTrigger {...button({ size: "sm", variant: "outline" })}>
            Dropdown ({last()})
          </MenuTrigger>
          <MenuContent {...menuContent()}>
            <MenuItem
              onSelect={() => last.set("Duplicate")}
              class={(s) => menuItem({ highlighted: s.highlighted }).class}
            >
              Duplicate <MenuShortcut {...menuShortcut()}>⌘D</MenuShortcut>
            </MenuItem>
            <MenuItem
              onSelect={() => last.set("Archive")}
              class={(s) => menuItem({ highlighted: s.highlighted }).class}
            >
              Archive <MenuShortcut {...menuShortcut()}>⌘E</MenuShortcut>
            </MenuItem>
            <MenuSeparator {...menuSeparator()} />
            <MenuItem
              onSelect={() => last.set("Delete")}
              class={(s) =>
                menuItem({ destructive: true, highlighted: s.highlighted })
                  .class
              }
            >
              Delete <MenuShortcut {...menuShortcut()}>⌫</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>

        <Menu>
          <MenuContextTrigger style="border:1px dashed oklch(0.5 0 0 / 0.35);border-radius:8px;padding:8px 14px;font-size:0.8125rem;cursor:context-menu;user-select:none">
            Right-click here (Context Menu)
          </MenuContextTrigger>
          <MenuContent {...menuContent()}>
            <MenuItem
              onSelect={() => last.set("Back")}
              class={(s) => menuItem({ highlighted: s.highlighted }).class}
            >
              Back <MenuShortcut {...menuShortcut()}>⌘[</MenuShortcut>
            </MenuItem>
            <MenuItem
              onSelect={() => last.set("Reload")}
              class={(s) => menuItem({ highlighted: s.highlighted }).class}
            >
              Reload <MenuShortcut {...menuShortcut()}>⌘R</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>
    </div>
  );
}

function AccordionDemo() {
  return (
    <div style="width:100%;max-width:400px">
      <Accordion defaultValue={["q1"]} {...accordion()}>
        <AccordionItem value="q1" {...accordionItem()}>
          <AccordionHeader {...accordionHeader()}>
            <AccordionTrigger
              class={(s) => accordionTrigger({ open: s.open }).class}
            >
              Does coatx require a StyleX plugin?
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel {...accordionContent()}>
            No. Import coatx/styles.css once and spread recipe attributes onto
            any HTML element or @ilha/ui-sdk part.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="q2" {...accordionItem()}>
          <AccordionHeader {...accordionHeader()}>
            <AccordionTrigger
              class={(s) => accordionTrigger({ open: s.open }).class}
            >
              Can StyleX apps still compose styles?
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel {...accordionContent()}>
            Yes — every module exports its compiled StyleX map plus
            tokens.stylex with matching CSS variable hashes.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function CommandDemo() {
  return (
    <div style="width:100%;max-width:360px">
      <Command {...command()}>
        <div {...commandInputWrapper()}>
          <CommandInput
            aria-label="Search commands"
            placeholder="Type a command or search..."
            {...commandInput()}
          />
        </div>
        <CommandList {...commandList()}>
          <CommandGroup {...commandGroup()}>
            <CommandGroupLabel {...commandGroupHeading()}>
              Suggestions
            </CommandGroupLabel>
            <CommandItem
              value="button"
              class={(s) => commandItem({ highlighted: s.highlighted }).class}
            >
              Button <span {...commandShortcut()}>⌘B</span>
            </CommandItem>
            <CommandItem
              value="dialog"
              class={(s) => commandItem({ highlighted: s.highlighted }).class}
            >
              Dialog <span {...commandShortcut()}>⌘D</span>
            </CommandItem>
            <CommandItem
              value="theming"
              class={(s) => commandItem({ highlighted: s.highlighted }).class}
            >
              Theming <span {...commandShortcut()}>⌘T</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandEmpty {...commandEmpty()}>No results found.</CommandEmpty>
      </Command>
    </div>
  );
}

function PaginationDemo() {
  return (
    <Pagination
      aria-label="Pagination"
      pageCount={5}
      defaultPage={2}
      {...pagination()}
    >
      <PaginationList {...paginationContent()}>
        {[1, 2, 3].map((p) => (
          <PaginationItem key={p} {...paginationItem()}>
            <PaginationLink
              page={p}
              class={(s) => paginationLink({ active: s.current }).class}
            />
          </PaginationItem>
        ))}
        <PaginationItem {...paginationItem()}>
          <PaginationEllipsis {...paginationEllipsis()} />
        </PaginationItem>
        <PaginationItem {...paginationItem()}>
          <PaginationLink
            page={5}
            class={(s) => paginationLink({ active: s.current }).class}
          />
        </PaginationItem>
      </PaginationList>
    </Pagination>
  );
}

function BreadcrumbDemo() {
  return (
    <nav aria-label="Breadcrumb" {...breadcrumb()}>
      <ol {...breadcrumbList()}>
        <li {...breadcrumbItem()}>
          <a
            href="#home"
            {...breadcrumbLink()}
            onclick={(e) => e.preventDefault()}
          >
            Docs
          </a>
        </li>
        <li {...breadcrumbSeparator()} aria-hidden="true">
          /
        </li>
        <li {...breadcrumbItem()}>
          <span {...breadcrumbEllipsis()}>…</span>
        </li>
        <li {...breadcrumbSeparator()} aria-hidden="true">
          /
        </li>
        <li {...breadcrumbItem()}>
          <a
            href="#components"
            {...breadcrumbLink()}
            onclick={(e) => e.preventDefault()}
          >
            Components
          </a>
        </li>
        <li {...breadcrumbSeparator()} aria-hidden="true">
          /
        </li>
        <li {...breadcrumbItem()}>
          <span {...breadcrumbPage()} aria-current="page">
            Breadcrumb
          </span>
        </li>
      </ol>
    </nav>
  );
}

const DEMOS: Record<DemoName, () => JSX.Element> = {
  accordion: AccordionDemo,
  alert: AlertDemo,
  "aspect-ratio": AspectRatioDemo,
  avatar: AvatarDemo,
  badge: BadgeDemo,
  breadcrumb: BreadcrumbDemo,
  button: ButtonDemo,
  "button-group": ButtonGroupDemo,
  calendar: CalendarDemo,
  card: CardDemo,
  carousel: CarouselDemo,
  chart: ChartDemo,
  checkbox: CheckboxDemo,
  collapsible: CollapsibleDemo,
  combobox: ComboboxDemo,
  command: CommandDemo,
  "date-picker": DatePickerDemo,
  dialog: DialogDemo,
  drawer: DrawerDemo,
  empty: EmptyDemo,
  field: FieldDemo,
  hero: HeroDemo,
  "hover-card": HoverCardDemo,
  input: InputDemo,
  "input-otp": InputOtpDemo,
  item: ItemDemo,
  kbd: KbdDemo,
  label: LabelDemo,
  menu: MenuDemo,
  "native-select": NativeSelectDemo,
  "navigation-menu": NavigationMenuDemo,
  pagination: PaginationDemo,
  popover: PopoverDemo,
  progress: ProgressDemo,
  radio: RadioDemo,
  resizable: ResizableDemo,
  "scroll-area": ScrollAreaDemo,
  "segmented-control": SegmentedControlDemo,
  select: SelectDemo,
  separator: SeparatorDemo,
  sheet: SheetDemo,
  sidebar: SidebarDemo,
  skeleton: SkeletonDemo,
  slider: SliderDemo,
  spinner: SpinnerDemo,
  switch: SwitchDemo,
  table: TableDemo,
  tabs: TabsDemo,
  textarea: TextareaDemo,
  theming: HeroDemo,
  toast: ToastDemo,
  toggle: ToggleDemo,
  tooltip: TooltipDemo,
  typography: TypographyDemo,
};

export function ComponentDemo(props: { name: DemoName }) {
  const mode = atom<ThemeMode>("light");
  const accentId = atom("neutral");

  const currentMode = mode();
  const activeAccent = ACCENTS.find((a) => a.id === accentId()) ?? ACCENTS[0];
  const overrides =
    currentMode === "dark" ? activeAccent.dark : activeAccent.light;
  const scoped = theme(currentMode, overrides);
  const Render = DEMOS[props.name] ?? ButtonDemo;

  return (
    <div
      {...scoped}
      style={[
        scoped.style,
        "border:1px solid oklch(0.5 0 0 / 0.18)",
        "border-radius:12px",
        "overflow:visible",
        `background:${currentMode === "dark" ? "oklch(0.145 0 0)" : "oklch(1 0 0)"}`,
        `color:${currentMode === "dark" ? "oklch(0.985 0 0)" : "oklch(0.145 0 0)"}`,
      ]
        .filter(Boolean)
        .join(";")}
    >
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-bottom:1px solid oklch(0.5 0 0 / 0.14)">
        <div style="display:inline-flex;align-items:center;gap:6px">
          {ACCENTS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-label={`${preset.label} accent`}
              title={preset.label}
              onclick={() => accentId.set(preset.id)}
              style={`width:16px;height:16px;border-radius:9999px;cursor:pointer;padding:0;background:${preset.swatch};border:2px solid ${
                preset.id === activeAccent.id
                  ? currentMode === "dark"
                    ? "#fff"
                    : "#111"
                  : "transparent"
              }`}
            />
          ))}
        </div>
        <SegmentedControl
          aria-label="Preview theme"
          value={currentMode}
          onValueChange={(next) => {
            if (next === "light" || next === "dark") {
              mode.set(next);
            }
          }}
          {...segmentedControl()}
        >
          <SegmentedControlItem
            value="light"
            class={(s) =>
              segmentedControlItem({ checked: s.checked, size: "sm" }).class
            }
          >
            Light
          </SegmentedControlItem>
          <SegmentedControlItem
            value="dark"
            class={(s) =>
              segmentedControlItem({ checked: s.checked, size: "sm" }).class
            }
          >
            Dark
          </SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div style="display:flex;align-items:center;justify-content:center;padding:28px 20px;min-height:140px">
        <Render />
      </div>
    </div>
  );
}
