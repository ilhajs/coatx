import { describe, expect, test } from "bun:test";

import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { Button } from "@ilha/ui-sdk/button";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import { renderToString } from "ilha";
import { render } from "ilha/test";

import { button } from "../dist/button.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import { theme } from "../dist/themes.stylex.js";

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
});
