// Interactive coatx catalog tiles styled purely with coatx recipes + StyleX over @ilha/ui-sdk.
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ilha/ui-sdk/accordion";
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
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@ilha/ui-sdk/menu";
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
  ProgressTrack,
} from "@ilha/ui-sdk/progress";
import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ilha/ui-sdk/select";
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ilha/ui-sdk/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import * as stylex from "@stylexjs/stylex";
import { atom } from "ilha";

import {
  accordion,
  accordionContent,
  accordionHeader,
  accordionItem,
  accordionTrigger,
} from "../../dist/accordion.js";
import { alert, alertDescription, alertTitle } from "../../dist/alert.js";
import { avatar, avatarFallback } from "../../dist/avatar.js";
import { badge } from "../../dist/badge.js";
import {
  breadcrumb,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbSeparator,
} from "../../dist/breadcrumb.js";
import { button } from "../../dist/button.js";
import { checkbox, checkboxIndicator } from "../../dist/checkbox.js";
import {
  command,
  commandEmpty,
  commandGroup,
  commandGroupHeading,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
} from "../../dist/command.js";
import {
  dialogBackdrop,
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogFooter,
  dialogHeader,
  dialogTitle,
} from "../../dist/dialog.js";
import { field, fieldLabel } from "../../dist/field.js";
import { input } from "../../dist/input.js";
import { kbd, kbdGroup } from "../../dist/kbd.js";
import {
  menuContent,
  menuItem,
  menuSeparator,
  menuShortcut,
} from "../../dist/menu.js";
import {
  pagination,
  paginationContent,
  paginationItem,
  paginationLink,
} from "../../dist/pagination.js";
import {
  popoverContent,
  popoverDescription,
  popoverTitle,
} from "../../dist/popover.js";
import {
  progress,
  progressIndicator,
  progressTrack,
} from "../../dist/progress.js";
import { radio, radioGroup, radioIndicator } from "../../dist/radio.js";
import {
  selectContent,
  selectItem,
  selectTrigger,
  selectValue,
} from "../../dist/select.js";
import { separator } from "../../dist/separator.js";
import { skeleton } from "../../dist/skeleton.js";
import { switchRoot, switchThumb } from "../../dist/switch.js";
import {
  table,
  tableBody,
  tableCell,
  tableContainer,
  tableHead,
  tableHeader,
  tableRow,
} from "../../dist/table.js";
import { tabs, tabsList, tabsPanel, tabsTab } from "../../dist/tabs.js";
import { toast, toastDescription, toastTitle } from "../../dist/toast.js";
import { colors } from "../../dist/tokens.stylex.js";
import { tooltipContent } from "../../dist/tooltip.js";
import type { Tile } from "../types";

const layout = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    width: "100%",
  },
  row: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  twoCol: {
    alignItems: "start",
    display: "grid",
    gap: 14,
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    width: "100%",
  },
  inlineLabel: {
    alignItems: "center",
    color: colors.foreground,
    cursor: "pointer",
    display: "inline-flex",
    fontSize: "0.8125rem",
    gap: 8,
  },
  mutedText: {
    color: colors.mutedForeground,
    fontSize: "0.8125rem",
    marginBlock: 0,
  },
  skelLine: {
    height: 10,
    width: "72%",
  },
  skelShort: {
    height: 10,
    width: "44%",
  },
  compactList: {
    maxHeight: 112,
  },
  compactTrigger: {
    paddingBlock: "0.5rem",
  },
  compactContent: {
    paddingBottom: "0.5rem",
  },
});

function ButtonsAndBadges() {
  const clicks = atom(0);

  return (
    <div {...stylex.attrs(layout.stack)}>
      <div {...stylex.attrs(layout.row)}>
        <Button
          {...button({ size: "sm", variant: "default" })}
          onclick={() => clicks.update((n) => n + 1)}
        >
          Primary {clicks() > 0 ? `(${clicks()})` : ""}
        </Button>
        <Button {...button({ size: "sm", variant: "secondary" })}>
          Secondary
        </Button>
        <Button {...button({ size: "sm", variant: "outline" })}>Outline</Button>
        <Button {...button({ size: "sm", variant: "ghost" })}>Ghost</Button>
        <Button {...button({ size: "sm", variant: "destructive" })}>
          Delete
        </Button>
      </div>
      <div {...separator()} />
      <div {...stylex.attrs(layout.row)}>
        <span {...badge()}>Default</span>
        <span {...badge({ variant: "secondary" })}>Secondary</span>
        <span {...badge({ variant: "outline" })}>Outline</span>
        <span {...badge({ variant: "destructive" })}>Alert</span>
        <span {...kbdGroup()}>
          <kbd {...kbd()}>⌘</kbd>
          <kbd {...kbd()}>K</kbd>
        </span>
      </div>
    </div>
  );
}

function FormsAndFields() {
  const agreed = atom(true);
  const plan = atom("pro");
  const notify = atom(true);

  return (
    <div {...stylex.attrs(layout.twoCol)}>
      <div {...stylex.attrs(layout.stack)}>
        <div {...field()}>
          <label {...fieldLabel()} for="coatx-email">
            Workspace email
          </label>
          <input
            id="coatx-email"
            type="email"
            placeholder="you@ilha.build"
            {...input({ size: "sm" })}
          />
        </div>
        <div {...stylex.attrs(layout.row)}>
          <Select defaultValue="stylex">
            <SelectTrigger
              aria-label="Engine"
              {...selectTrigger({ size: "sm" })}
            >
              <SelectValue {...selectValue()} />
            </SelectTrigger>
            <SelectContent {...selectContent()}>
              <SelectList>
                <SelectItem
                  value="stylex"
                  class={(state) =>
                    selectItem({
                      highlighted: state.highlighted,
                      selected: state.selected,
                    }).class
                  }
                >
                  StyleX atomic
                </SelectItem>
                <SelectItem
                  value="zero"
                  class={(state) =>
                    selectItem({
                      highlighted: state.highlighted,
                      selected: state.selected,
                    }).class
                  }
                >
                  Zero-compiler CSS
                </SelectItem>
              </SelectList>
            </SelectContent>
          </Select>
          <label {...stylex.attrs(layout.inlineLabel)}>
            <Switch
              checked={notify()}
              onCheckedChange={(next) => notify.set(next)}
              class={(state) =>
                switchRoot({ checked: state.checked, size: "sm" }).class
              }
            >
              <SwitchThumb
                class={(state) =>
                  switchThumb({ checked: state.checked, size: "sm" }).class
                }
              />
            </Switch>
            Alerts
          </label>
        </div>
      </div>
      <div {...stylex.attrs(layout.stack)}>
        <label {...stylex.attrs(layout.inlineLabel)}>
          <Checkbox
            checked={agreed()}
            onCheckedChange={(next) => agreed.set(next === true)}
            class={(state) =>
              checkbox({
                checked: state.checked,
                indeterminate: state.indeterminate,
              }).class
            }
          >
            <CheckboxIndicator
              keepMounted
              class={(state) =>
                checkboxIndicator({ checked: state.checked }).class
              }
            >
              ✓
            </CheckboxIndicator>
          </Checkbox>
          Zero global CSS reset
        </label>
        <RadioGroup
          aria-label="Tier"
          value={plan()}
          onValueChange={(next) => next && plan.set(next)}
          {...radioGroup({ orientation: "horizontal" })}
        >
          {(["free", "pro"] as const).map((tier) => (
            <label key={tier} {...stylex.attrs(layout.inlineLabel)}>
              <Radio
                value={tier}
                class={(state) => radio({ checked: state.checked }).class}
              >
                <RadioIndicator
                  keepMounted
                  class={(state) =>
                    radioIndicator({ checked: state.checked }).class
                  }
                />
              </Radio>
              {tier === "free" ? "Starter" : "Studio"}
            </label>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
}

function TabsShowcase() {
  return (
    <div {...stylex.attrs(layout.stack)}>
      <Tabs defaultValue="zero" {...tabs()}>
        <TabsList {...tabsList()}>
          <TabsTab
            value="zero"
            class={(state) => tabsTab({ selected: state.selected }).class}
          >
            Zero-compiler
          </TabsTab>
          <TabsTab
            value="stylex"
            class={(state) => tabsTab({ selected: state.selected }).class}
          >
            StyleX
          </TabsTab>
        </TabsList>
        <TabsPanel value="zero" {...tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Import <code>coatx/styles.css</code> and spread recipe attributes.
          </p>
        </TabsPanel>
        <TabsPanel value="stylex" {...tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Compose <code>buttonStyles</code> and{" "}
            <code>createTheme(colors)</code>.
          </p>
        </TabsPanel>
      </Tabs>
      <Tabs defaultValue="tokens" {...tabs()}>
        <TabsList {...tabsList({ variant: "line" })}>
          <TabsTab
            value="tokens"
            class={(state) =>
              tabsTab({ selected: state.selected, variant: "line" }).class
            }
          >
            Tokens
          </TabsTab>
          <TabsTab
            value="themes"
            class={(state) =>
              tabsTab({ selected: state.selected, variant: "line" }).class
            }
          >
            Themes
          </TabsTab>
        </TabsList>
        <TabsPanel value="tokens" {...tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Tailwind v4 Neutral / Vega oklch semantic variables.
          </p>
        </TabsPanel>
        <TabsPanel value="themes" {...tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Switch Light, Dark, or any accent live in the header.
          </p>
        </TabsPanel>
      </Tabs>
    </div>
  );
}

function DisplayAndTable() {
  const selectedRow = atom("styles.css");
  const rows = [
    { file: "styles.css", size: "24.9 kB", mode: "Atomic CSS" },
    { file: "tokens.stylex", size: "1.5 kB", mode: "VarGroup" },
    { file: "themes.stylex", size: "2.1 kB", mode: "Light / Dark" },
  ];

  return (
    <div {...stylex.attrs(layout.twoCol)}>
      <div {...stylex.attrs(layout.stack)}>
        <div {...alert()}>
          <p {...alertTitle()}>Dual-mode build</p>
          <p {...alertDescription()}>
            Same atomic classes with or without a StyleX plugin.
          </p>
        </div>
        <div {...stylex.attrs(layout.row)}>
          <span {...avatar({ size: "sm" })}>
            <span {...avatarFallback()}>CX</span>
          </span>
          <Avatar {...avatar({ size: "default" })}>
            <AvatarFallback {...avatarFallback()}>SX</AvatarFallback>
          </Avatar>
          <div {...stylex.attrs(layout.stack)} style="flex:1;gap:5px">
            <div
              {...skeleton({ class: stylex.attrs(layout.skelLine).class })}
            />
            <div
              {...skeleton({ class: stylex.attrs(layout.skelShort).class })}
            />
          </div>
        </div>
        <Progress
          aria-label="Build progress"
          value={76}
          max={100}
          {...progress()}
        >
          <ProgressTrack {...progressTrack()}>
            <ProgressIndicator {...progressIndicator()} />
          </ProgressTrack>
        </Progress>
      </div>
      <div {...tableContainer()}>
        <table {...table()}>
          <thead {...tableHeader()}>
            <tr {...tableRow()}>
              <th {...tableHead()}>Artifact</th>
              <th {...tableHead()}>Size</th>
            </tr>
          </thead>
          <tbody {...tableBody()}>
            {rows.map((row) => (
              <tr
                key={row.file}
                {...tableRow({ selected: selectedRow() === row.file })}
                style="cursor:pointer"
                onclick={() => selectedRow.set(row.file)}
              >
                <td {...tableCell()}>{row.file}</td>
                <td {...tableCell()}>{row.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OverlaysAndToasts() {
  const notice = atom<"default" | "success" | "destructive">("success");

  return (
    <div {...stylex.attrs(layout.stack)}>
      <div {...stylex.attrs(layout.row)}>
        <Dialog>
          <DialogTrigger {...button({ size: "sm", variant: "outline" })}>
            Dialog
          </DialogTrigger>
          <DialogBackdrop {...dialogBackdrop()} />
          <DialogContent {...dialogContent({ size: "sm" })}>
            <div {...dialogHeader()}>
              <DialogTitle {...dialogTitle()}>CoatX Dialog</DialogTitle>
              <DialogDescription {...dialogDescription()}>
                Styled with coatx/dialog and inherits the active theme scope.
              </DialogDescription>
            </div>
            <div {...dialogFooter()}>
              <DialogClose {...button({ size: "sm", variant: "default" })}>
                Done
              </DialogClose>
            </div>
            <DialogClose aria-label="Close" {...dialogClose()}>
              ×
            </DialogClose>
          </DialogContent>
        </Dialog>

        <Popover>
          <PopoverTrigger {...button({ size: "sm", variant: "secondary" })}>
            Popover
          </PopoverTrigger>
          <PopoverContent {...popoverContent()}>
            <PopoverTitle {...popoverTitle()}>Scoped tokens</PopoverTitle>
            <PopoverDescription {...popoverDescription()}>
              Popover panels read colors.popover and shadows.md automatically.
            </PopoverDescription>
          </PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger {...button({ size: "sm", variant: "ghost" })}>
            Hover tip
          </TooltipTrigger>
          <TooltipContent {...tooltipContent()}>
            Zero global CSS reset
          </TooltipContent>
        </Tooltip>
      </div>
      <div
        {...toast({ variant: notice() })}
        style="cursor:pointer"
        onclick={() =>
          notice.set(
            notice() === "success"
              ? "destructive"
              : notice() === "destructive"
                ? "default"
                : "success"
          )
        }
      >
        <div>
          <p {...toastTitle()}>
            {notice() === "success"
              ? "Published preview"
              : notice() === "destructive"
                ? "Token conflict"
                : "Build complete"}
          </p>
          <p {...toastDescription()}>Click to cycle coatx toast variants.</p>
        </div>
      </div>
    </div>
  );
}

function NavigationAndMenus() {
  const picked = atom("Duplicate");

  return (
    <div {...stylex.attrs(layout.twoCol)}>
      <div {...stylex.attrs(layout.stack)}>
        <nav aria-label="Breadcrumb" {...breadcrumb()}>
          <ol {...breadcrumbList()}>
            <li {...breadcrumbItem()}>
              <a
                href="#coatx-navigation"
                {...breadcrumbLink()}
                onclick={(e) => e.preventDefault()}
              >
                ilha
              </a>
            </li>
            <li {...breadcrumbSeparator()} aria-hidden="true">
              /
            </li>
            <li {...breadcrumbItem()}>
              <span {...breadcrumbPage()}>coatx</span>
            </li>
          </ol>
        </nav>

        <div {...stylex.attrs(layout.row)}>
          <Menu>
            <MenuTrigger {...button({ size: "sm", variant: "outline" })}>
              Menu · {picked()}
            </MenuTrigger>
            <MenuContent {...menuContent()}>
              <MenuItem
                onSelect={() => picked.set("Duplicate")}
                class={(state) =>
                  menuItem({ highlighted: state.highlighted }).class
                }
              >
                Duplicate <MenuShortcut {...menuShortcut()}>⌘D</MenuShortcut>
              </MenuItem>
              <MenuSeparator {...menuSeparator()} />
              <MenuItem
                onSelect={() => picked.set("Delete")}
                class={(state) =>
                  menuItem({
                    destructive: true,
                    highlighted: state.highlighted,
                  }).class
                }
              >
                Delete <MenuShortcut {...menuShortcut()}>⌫</MenuShortcut>
              </MenuItem>
            </MenuContent>
          </Menu>
        </div>

        <Accordion defaultValue={["a"]} {...accordion()}>
          <AccordionItem value="a" {...accordionItem()}>
            <AccordionHeader {...accordionHeader()}>
              <AccordionTrigger
                class={(state) =>
                  accordionTrigger({
                    class: stylex.attrs(layout.compactTrigger).class,
                    open: state.open,
                  }).class
                }
              >
                Framework neutral?
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel
              {...accordionContent({
                class: stylex.attrs(layout.compactContent).class,
              })}
            >
              Recipes return plain HTML {"{ class, style }"}.
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </div>

      <div {...stylex.attrs(layout.stack)}>
        <Command {...command()}>
          <div {...commandInputWrapper()}>
            <CommandInput
              aria-label="Filter coatx commands"
              placeholder="Search recipes..."
              {...commandInput()}
            />
          </div>
          <CommandList
            {...commandList({
              class: stylex.attrs(layout.compactList).class,
            })}
          >
            <CommandGroup {...commandGroup()}>
              <CommandGroupLabel {...commandGroupHeading()}>
                Recipes
              </CommandGroupLabel>
              <CommandItem
                value="button"
                class={(state) =>
                  commandItem({ highlighted: state.highlighted }).class
                }
              >
                coatx/button
              </CommandItem>
              <CommandItem
                value="dialog"
                class={(state) =>
                  commandItem({ highlighted: state.highlighted }).class
                }
              >
                coatx/dialog
              </CommandItem>
            </CommandGroup>
          </CommandList>
          <CommandEmpty {...commandEmpty()}>No recipe found.</CommandEmpty>
        </Command>

        <Pagination
          aria-label="CoatX pages"
          pageCount={3}
          defaultPage={1}
          {...pagination()}
        >
          <PaginationList {...paginationContent()}>
            {[1, 2, 3].map((p) => (
              <PaginationItem key={p} {...paginationItem()}>
                <PaginationLink
                  page={p}
                  class={(state) =>
                    paginationLink({ active: state.current }).class
                  }
                />
              </PaginationItem>
            ))}
          </PaginationList>
        </Pagination>
      </div>
    </div>
  );
}

export const tiles: Tile[] = [
  {
    id: "coatx-buttons",
    title: "Buttons & badges.",
    blurb: "CoatX variants, badges, and keycaps react to the live theme.",
    Demo: ButtonsAndBadges,
  },
  {
    id: "coatx-forms",
    title: "Forms & fields.",
    blurb: "Input, select, switch, checkbox, and radio over @ilha/ui-sdk.",
    size: "wide",
    Demo: FormsAndFields,
  },
  {
    id: "coatx-tabs",
    title: "Pill & line tabs.",
    blurb: "Two shadcn/ui tab styles compiled to atomic StyleX classes.",
    Demo: TabsShowcase,
  },
  {
    id: "coatx-display",
    title: "Display & data.",
    blurb: "Alert, avatar, skeleton pulse, progress, and selectable table.",
    size: "wide",
    Demo: DisplayAndTable,
  },
  {
    id: "coatx-overlays",
    title: "Overlays & toasts.",
    blurb: "Dialog, popover, tooltip, and toast variants in one scope.",
    Demo: OverlaysAndToasts,
  },
  {
    id: "coatx-navigation",
    title: "Menus & navigation.",
    blurb: "Breadcrumb, menu, accordion, command palette, and pagination.",
    size: "wide",
    Demo: NavigationAndMenus,
  },
];
