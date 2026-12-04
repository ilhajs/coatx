import { describe, expect, test } from "bun:test";

import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { Button } from "@ilha/ui-sdk/button";
import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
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
import { Toggle } from "@ilha/ui-sdk/toggle";
import { renderToString } from "ilha";
import { render } from "ilha/test";

import { button } from "../dist/button.js";
import { checkbox, checkboxIndicator } from "../dist/checkbox.js";
import { radio, radioGroup, radioIndicator } from "../dist/radio.js";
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
import { toggle } from "../dist/toggle.js";

if (typeof document === "undefined") {
  GlobalRegistrator.register();
}

const StyledAppearance = () => (
  <section
    {...theme("dark", {
      primary: "oklch(0.62 0.21 255)",
      ring: "oklch(0.62 0.21 255)",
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
});
