import { describe, expect, test } from "bun:test";

import { GlobalRegistrator } from "@happy-dom/global-registrator";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ilha/ui-sdk/accordion";
import { Avatar, AvatarFallback } from "@ilha/ui-sdk/avatar";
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
} from "@ilha/ui-sdk/calendar";
import type { CalendarGridCell } from "@ilha/ui-sdk/calendar";
import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@ilha/ui-sdk/collapsible";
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
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@ilha/ui-sdk/menu";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from "@ilha/ui-sdk/otp-input";
import {
  Pagination,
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
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from "@ilha/ui-sdk/resizable";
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
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ilha/ui-sdk/toast";
import { Toggle } from "@ilha/ui-sdk/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import { renderToString } from "ilha";
import { render } from "ilha/test";

import {
  accordion,
  accordionContent,
  accordionHeader,
  accordionItem,
  accordionTrigger,
} from "../dist/accordion.js";
import { avatar, avatarFallback } from "../dist/avatar.js";
import { button } from "../dist/button.js";
import {
  calendar,
  calendarDay,
  calendarGrid,
  calendarHeader,
  calendarHeading,
  calendarNavButton,
  calendarWeekday,
} from "../dist/calendar.js";
import { checkbox, checkboxIndicator } from "../dist/checkbox.js";
import {
  collapsible,
  collapsibleContent,
  collapsibleTrigger,
} from "../dist/collapsible.js";
import {
  command,
  commandEmpty,
  commandGroup,
  commandGroupHeading,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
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
  drawerHandle,
  drawerHeader,
  drawerTitle,
} from "../dist/drawer.js";
import {
  inputOtp,
  inputOtpGroup,
  inputOtpSeparator,
  inputOtpSlot,
} from "../dist/input-otp.js";
import { menuContent, menuItem, menuSeparator } from "../dist/menu.js";
import {
  pagination,
  paginationContent,
  paginationItem,
  paginationLink,
} from "../dist/pagination.js";
import {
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
import {
  resizableHandle,
  resizableHandleGrip,
  resizablePanel,
  resizablePanelGroup,
} from "../dist/resizable.js";
import {
  scrollArea,
  scrollAreaScrollbar,
  scrollAreaThumb,
  scrollAreaViewport,
} from "../dist/scroll-area.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import {
  selectContent,
  selectItem,
  selectTrigger,
  selectValue,
} from "../dist/select.js";
import { switchRoot, switchThumb } from "../dist/switch.js";
import { theme } from "../dist/themes.stylex.js";
import {
  toast,
  toastAction,
  toastClose,
  toastDescription,
  toastRegion,
  toastTitle,
} from "../dist/toast.js";
import { toggle } from "../dist/toggle.js";
import { tooltipContent } from "../dist/tooltip.js";

if (typeof document === "undefined") {
  GlobalRegistrator.register();
}

const StyledAppearance = () => (
  <section
    {...theme("dark", {
      colors: {
        primary: "oklch(0.62 0.21 255)",
        ring: "oklch(0.62 0.21 255)",
      },
    })}
  >
    <SegmentedControl
      aria-label="Appearance"
      defaultValue="system"
      {...segmentedControl()}
    >
      <SegmentedControlItem
        value="system"
        class={(state) =>
          segmentedControlItem({ checked: state.checked }).class
        }
      >
        System
      </SegmentedControlItem>
      <SegmentedControlItem
        value="dark"
        class={(state) =>
          segmentedControlItem({ checked: state.checked }).class
        }
      >
        Dark
      </SegmentedControlItem>
    </SegmentedControl>
    <Button {...button({ size: "sm", variant: "outline" })}>Reset</Button>
  </section>
);

const StyledFormControls = () => (
  <div {...theme("light")}>
    <Checkbox
      aria-label="Accept terms"
      defaultChecked={false}
      class={(state) =>
        checkbox({
          checked: state.checked,
          indeterminate: state.indeterminate,
        }).class
      }
    >
      <CheckboxIndicator
        keepMounted
        class={(state) => checkboxIndicator({ checked: state.checked }).class}
      >
        ✓
      </CheckboxIndicator>
    </Checkbox>

    <Switch
      aria-label="Dark mode"
      defaultChecked={false}
      class={(state) => switchRoot({ checked: state.checked }).class}
    >
      <SwitchThumb
        class={(state) => switchThumb({ checked: state.checked }).class}
      />
    </Switch>

    <RadioGroup aria-label="Plan" defaultValue="free" {...radioGroup()}>
      <Radio
        aria-label="Free"
        value="free"
        class={(state) => radio({ checked: state.checked }).class}
      >
        <RadioIndicator
          keepMounted
          class={(state) => radioIndicator({ checked: state.checked }).class}
        />
      </Radio>
      <Radio
        aria-label="Pro"
        value="pro"
        class={(state) => radio({ checked: state.checked }).class}
      >
        <RadioIndicator
          keepMounted
          class={(state) => radioIndicator({ checked: state.checked }).class}
        />
      </Radio>
    </RadioGroup>

    <Toggle
      aria-label="Bold"
      defaultPressed={false}
      class={(state) =>
        toggle({ pressed: state.pressed, variant: "outline" }).class
      }
    >
      B
    </Toggle>

    <Select defaultValue="ts">
      <SelectTrigger aria-label="Language" {...selectTrigger()}>
        <SelectValue {...selectValue()} />
      </SelectTrigger>
      <SelectContent {...selectContent()}>
        <SelectList>
          <SelectItem
            value="ts"
            class={(state) =>
              selectItem({
                highlighted: state.highlighted,
                selected: state.selected,
              }).class
            }
          >
            TypeScript
          </SelectItem>
          <SelectItem
            value="rs"
            class={(state) =>
              selectItem({
                highlighted: state.highlighted,
                selected: state.selected,
              }).class
            }
          >
            Rust
          </SelectItem>
        </SelectList>
      </SelectContent>
    </Select>
  </div>
);

const StyledDisplayControls = () => (
  <div {...theme("dark")}>
    <Progress value={60} max={100} {...progress()}>
      <ProgressLabel {...progressLabel()}>Uploading</ProgressLabel>
      <ProgressValue {...progressValue()} />
      <ProgressTrack {...progressTrack()}>
        <ProgressIndicator {...progressIndicator()} />
      </ProgressTrack>
    </Progress>

    <Avatar {...avatar({ size: "lg" })}>
      <AvatarFallback {...avatarFallback()}>CX</AvatarFallback>
    </Avatar>

    <ScrollArea {...scrollArea()}>
      <ScrollAreaViewport {...scrollAreaViewport()}>
        <div>Scrollable item</div>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar
        orientation="vertical"
        {...scrollAreaScrollbar({ orientation: "vertical" })}
      >
        <ScrollAreaThumb {...scrollAreaThumb()} />
      </ScrollAreaScrollbar>
    </ScrollArea>
  </div>
);

const StyledOverlays = () => (
  <div {...theme("light")}>
    <Dialog defaultOpen={false}>
      <DialogTrigger {...button({ variant: "outline" })}>
        Open Dialog
      </DialogTrigger>
      <DialogBackdrop {...dialogBackdrop()} />
      <DialogContent {...dialogContent({ size: "sm" })}>
        <div {...dialogHeader()}>
          <DialogTitle {...dialogTitle()}>Confirm action</DialogTitle>
          <DialogDescription {...dialogDescription()}>
            This action cannot be undone.
          </DialogDescription>
        </div>
        <div {...dialogFooter()}>
          <DialogClose {...dialogClose()}>×</DialogClose>
        </div>
      </DialogContent>
    </Dialog>

    <Popover defaultOpen={true}>
      <PopoverTrigger {...button({ size: "sm", variant: "ghost" })}>
        Details
      </PopoverTrigger>
      <PopoverContent {...popoverContent()}>
        <PopoverTitle {...popoverTitle()}>Popover heading</PopoverTitle>
        <PopoverDescription {...popoverDescription()}>
          Popover body copy.
        </PopoverDescription>
      </PopoverContent>
    </Popover>

    <Tooltip defaultOpen={true}>
      <TooltipTrigger {...button({ size: "sm" })}>Hover me</TooltipTrigger>
      <TooltipContent {...tooltipContent()}>Helpful tip</TooltipContent>
    </Tooltip>
  </div>
);

const StyledNavigation = () => (
  <div {...theme("dark")}>
    <Accordion defaultValue={["faq-1"]} {...accordion()}>
      <AccordionItem value="faq-1" {...accordionItem()}>
        <AccordionHeader {...accordionHeader()}>
          <AccordionTrigger
            class={(state) => accordionTrigger({ open: state.open }).class}
          >
            What is coatx?
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel {...accordionContent()}>
          shadcn/ui ported to StyleX.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="faq-2" {...accordionItem()}>
        <AccordionHeader {...accordionHeader()}>
          <AccordionTrigger
            class={(state) => accordionTrigger({ open: state.open }).class}
          >
            Zero compiler?
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel {...accordionContent()}>
          Yes, via coatx/styles.css.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>

    <Menu defaultOpen={true}>
      <MenuTrigger {...button({ variant: "outline" })}>Actions</MenuTrigger>
      <MenuContent {...menuContent()}>
        <MenuItem
          class={(state) => menuItem({ highlighted: state.highlighted }).class}
        >
          Duplicate
        </MenuItem>
        <MenuSeparator {...menuSeparator()} />
        <MenuItem
          class={(state) =>
            menuItem({ destructive: true, highlighted: state.highlighted })
              .class
          }
        >
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>

    <Command {...command()}>
      <div {...commandInputWrapper()}>
        <CommandInput aria-label="Search commands" {...commandInput()} />
      </div>
      <CommandList {...commandList()}>
        <CommandGroup {...commandGroup()}>
          <CommandGroupLabel {...commandGroupHeading()}>
            Actions
          </CommandGroupLabel>
          <CommandItem
            value="theme"
            class={(state) =>
              commandItem({ highlighted: state.highlighted }).class
            }
          >
            Toggle theme
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandEmpty {...commandEmpty()}>No results.</CommandEmpty>
    </Command>

    <Pagination
      aria-label="Pages"
      pageCount={3}
      defaultPage={1}
      {...pagination()}
    >
      <PaginationList {...paginationContent()}>
        <PaginationItem {...paginationItem()}>
          <PaginationLink
            page={1}
            class={(state) => paginationLink({ active: state.current }).class}
          />
        </PaginationItem>
        <PaginationItem {...paginationItem()}>
          <PaginationLink
            page={2}
            class={(state) => paginationLink({ active: state.current }).class}
          />
        </PaginationItem>
      </PaginationList>
    </Pagination>
  </div>
);

const StyledExpandedPrimitives = () => (
  <div {...theme("light")}>
    <Collapsible defaultOpen={false} {...collapsible()}>
      <CollapsibleTrigger
        class={(state) => collapsibleTrigger({ open: state.open }).class}
      >
        Toggle details
      </CollapsibleTrigger>
      <CollapsiblePanel {...collapsibleContent()}>
        Hidden disclosure body
      </CollapsiblePanel>
    </Collapsible>

    <Resizable orientation="horizontal" {...resizablePanelGroup()}>
      <ResizablePanel defaultSize={50} {...resizablePanel()}>
        Pane A
      </ResizablePanel>
      <ResizableHandle
        aria-label="Resize panes"
        class={(state) => resizableHandle({ dragging: state.dragging }).class}
      >
        <div {...resizableHandleGrip()} />
      </ResizableHandle>
      <ResizablePanel defaultSize={50} {...resizablePanel()}>
        Pane B
      </ResizablePanel>
    </Resizable>

    <OTPInput
      maxLength={4}
      defaultValue="42"
      aria-label="Passcode"
      {...inputOtp()}
    >
      <OTPInputGroup {...inputOtpGroup()}>
        <OTPInputSlot
          index={0}
          class={(state) => inputOtpSlot({ active: state.active }).class}
        />
        <OTPInputSlot
          index={1}
          class={(state) => inputOtpSlot({ active: state.active }).class}
        />
      </OTPInputGroup>
      <OTPInputSeparator {...inputOtpSeparator()}>-</OTPInputSeparator>
      <OTPInputGroup {...inputOtpGroup()}>
        <OTPInputSlot
          index={2}
          class={(state) => inputOtpSlot({ active: state.active }).class}
        />
        <OTPInputSlot
          index={3}
          class={(state) => inputOtpSlot({ active: state.active }).class}
        />
      </OTPInputGroup>
    </OTPInput>

    <Drawer defaultOpen={true} side="bottom">
      <DrawerTrigger {...button({ size: "sm", variant: "outline" })}>
        Open drawer
      </DrawerTrigger>
      <DrawerBackdrop {...drawerBackdrop()} />
      <DrawerContent {...drawerContent({ direction: "bottom" })}>
        <DrawerHandle aria-label="Drag handle" {...drawerHandle()} />
        <div {...drawerHeader()}>
          <DrawerTitle {...drawerTitle()}>Sheet title</DrawerTitle>
          <DrawerDescription {...drawerDescription()}>
            Mobile bottom drawer copy.
          </DrawerDescription>
        </div>
      </DrawerContent>
    </Drawer>

    <Calendar
      mode="single"
      defaultMonth="2026-12"
      defaultValue="2026-12-12"
      {...calendar()}
    >
      <div {...calendarHeader()}>
        <CalendarPrevious aria-label="Previous" {...calendarNavButton()}>
          ‹
        </CalendarPrevious>
        <CalendarHeading {...calendarHeading()} />
        <CalendarNext aria-label="Next" {...calendarNavButton()}>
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
                  outside: s.outside,
                  selected: s.selected,
                  today: s.today,
                }).class
              }
            />
          )}
        </CalendarWeeks>
      </CalendarGrid>
    </Calendar>
  </div>
);

const StyledLiveToast = () => {
  const toaster = createToaster({ duration: 5000 });

  return (
    <div {...theme("light")}>
      <Button
        {...button({ variant: "outline" })}
        onclick={() =>
          toaster.success("Event created", {
            action: { label: "Undo" },
            description: "Sunday at 9:00 AM",
          })
        }
      >
        Show Toast
      </Button>
      <ToastRegion
        toaster={toaster}
        side="bottom"
        align="end"
        class={(s) =>
          toastRegion({ expanded: s.expanded, stacked: true }).class
        }
      >
        {() => (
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
            <ToastTitle {...toastTitle()} />
            <ToastDescription {...toastDescription()} />
            <ToastAction {...toastAction()} />
            <ToastClose {...toastClose()}>×</ToastClose>
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
};

describe("coatx + @ilha/ui-sdk integration", () => {
  test("renders on server and hydrates with state-driven coatx classes", async () => {
    const html = await renderToString(StyledAppearance);
    const darkThemeAttrs = theme("dark");
    expect(html).toContain(darkThemeAttrs.class ?? "");
    expect(html).toContain("oklch(0.62 0.21 255)");

    const ui = render(StyledAppearance, { ssr: true });
    await ui.settled();

    const radios = ui.queryAll<HTMLButtonElement>('[role="radio"]');
    expect(radios.length).toBe(2);

    const checkedClass = segmentedControlItem({ checked: true }).class ?? "";
    const uncheckedClass = segmentedControlItem({ checked: false }).class ?? "";
    expect(radios[0]?.getAttribute("class")).toBe(checkedClass);
    expect(radios[1]?.getAttribute("class")).toBe(uncheckedClass);

    radios[1]?.click();
    await ui.settled();
    expect(radios[0]?.getAttribute("class")).toBe(uncheckedClass);
    expect(radios[1]?.getAttribute("class")).toBe(checkedClass);

    ui.unmount();
  });

  test("hydrates checkbox, switch, radio, toggle, and select with reactive coatx state classes", async () => {
    const html = await renderToString(StyledFormControls);
    expect(html).toContain(checkbox({ checked: false }).class ?? "");
    expect(html).toContain(switchRoot({ checked: false }).class ?? "");

    const ui = render(StyledFormControls, { ssr: true });
    await ui.settled();

    const cb = ui.query<HTMLButtonElement>('[role="checkbox"]');
    expect(cb?.getAttribute("class")).toBe(checkbox({ checked: false }).class);
    cb?.click();
    await ui.settled();
    expect(cb?.getAttribute("class")).toBe(checkbox({ checked: true }).class);

    const sw = ui.query<HTMLButtonElement>('[role="switch"]');
    expect(sw?.getAttribute("class")).toBe(
      switchRoot({ checked: false }).class
    );
    sw?.click();
    await ui.settled();
    expect(sw?.getAttribute("class")).toBe(switchRoot({ checked: true }).class);

    const radios = ui.queryAll<HTMLButtonElement>('[role="radio"]');
    const checkedRadioClass = radio({ checked: true }).class ?? "";
    expect(radios[0]?.getAttribute("class")).toBe(checkedRadioClass);
    radios[1]?.click();
    await ui.settled();
    expect(radios[1]?.getAttribute("class")).toBe(checkedRadioClass);

    const boldToggle = ui.query<HTMLButtonElement>('button[aria-label="Bold"]');
    expect(boldToggle?.getAttribute("class")).toBe(
      toggle({ pressed: false, variant: "outline" }).class
    );
    boldToggle?.click();
    await ui.settled();
    expect(boldToggle?.getAttribute("class")).toBe(
      toggle({ pressed: true, variant: "outline" }).class
    );

    const trigger = ui.query<HTMLButtonElement>(
      'button[aria-label="Language"]'
    );

    expect(trigger?.getAttribute("class")).toBe(selectTrigger().class);

    ui.unmount();
  });

  test("renders and hydrates progress, avatar, and scroll-area with coatx classes", async () => {
    const html = await renderToString(StyledDisplayControls);
    expect(html).toContain(progressTrack().class ?? "");
    expect(html).toContain(avatar({ size: "lg" }).class ?? "");
    expect(html).toContain(scrollAreaViewport().class ?? "");

    const ui = render(StyledDisplayControls, { ssr: true });
    await ui.settled();

    const bar = ui.query<HTMLDivElement>('[role="progressbar"]');
    expect(bar?.getAttribute("aria-valuenow")).toBe("60");
    expect(bar?.getAttribute("class")).toBe(progress().class ?? "");

    ui.unmount();
  });

  test("renders and hydrates dialog, popover, and tooltip with coatx overlay classes", async () => {
    const html = await renderToString(StyledOverlays);
    expect(html).toContain(popoverContent().class ?? "");
    expect(html).toContain(tooltipContent().class ?? "");

    const ui = render(StyledOverlays, { ssr: true });
    await ui.settled();

    const openBtn = ui.query<HTMLButtonElement>("button");
    openBtn?.click();
    await ui.settled();

    const dialogEl = ui.query<HTMLDivElement>('[role="dialog"]');
    expect(dialogEl?.getAttribute("class")).toBe(
      dialogContent({ size: "sm" }).class ?? ""
    );

    ui.unmount();
  });

  test("renders and hydrates accordion, menu, command, and pagination with coatx classes", async () => {
    const html = await renderToString(StyledNavigation);
    expect(html).toContain(accordion().class ?? "");
    expect(html).toContain(menuContent().class ?? "");
    expect(html).toContain(command().class ?? "");
    expect(html).toContain(pagination().class ?? "");

    const ui = render(StyledNavigation, { ssr: true });
    await ui.settled();

    const pageLinks = ui.queryAll<HTMLButtonElement>("nav button");
    expect(pageLinks[0]?.getAttribute("class")).toBe(
      paginationLink({ active: true }).class ?? ""
    );
    expect(pageLinks[1]?.getAttribute("class")).toBe(
      paginationLink({ active: false }).class ?? ""
    );

    pageLinks[1]?.click();
    await ui.settled();
    expect(pageLinks[1]?.getAttribute("class")).toBe(
      paginationLink({ active: true }).class ?? ""
    );

    ui.unmount();
  });

  test("renders and hydrates collapsible, resizable, otp-input, and drawer with coatx classes", async () => {
    const html = await renderToString(StyledExpandedPrimitives);
    expect(html).toContain(collapsible().class ?? "");
    expect(html).toContain(resizablePanelGroup().class ?? "");
    expect(html).toContain(inputOtp().class ?? "");
    expect(html).toContain(drawerContent({ direction: "bottom" }).class ?? "");

    const ui = render(StyledExpandedPrimitives, { ssr: true });
    await ui.settled();

    const disclosureBtn = ui.query<HTMLButtonElement>("button");
    expect(disclosureBtn?.getAttribute("class")).toBe(
      collapsibleTrigger({ open: false }).class ?? ""
    );

    disclosureBtn?.click();
    await ui.settled();
    expect(disclosureBtn?.getAttribute("class")).toBe(
      collapsibleTrigger({ open: true }).class ?? ""
    );

    ui.unmount();
  });

  test("triggers live stacked toasts via @ilha/ui-sdk/toast with coatx classes", async () => {
    const ui = render(StyledLiveToast, { ssr: true });
    await ui.settled();

    const trigger = ui.query<HTMLButtonElement>("button");
    trigger?.click();
    await ui.settled();

    const toastEl = ui.query<HTMLLIElement>("li[data-type='success']");
    expect(toastEl).toBeTruthy();
    expect(toastEl?.textContent).toContain("Event created");
    expect(toastEl?.textContent).toContain("Undo");

    ui.unmount();
  });
});
