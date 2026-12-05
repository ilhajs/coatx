# coatx

Framework-neutral **shadcn/ui** styling ported to [StyleX](https://stylexjs.com/) — inspired by [Basecoat](https://github.com/hunvreus/basecoat) and shadcn/ui's Tailwind v4 `oklch` design tokens.

- **Dual-mode build** — works **with zero StyleX bundler plugin** (import `coatx/styles.css` + spread recipe attributes) _and_ composes natively in **StyleX-compiled apps** (`stylex.createTheme(colors, ...)` + `stylex.attrs(buttonStyles.base, custom)`).
- **Framework-neutral** — zero dependency on Ilha, React, Solid, or `@ilha/ui-sdk`. Recipes emit `{ class, style }` by default, or `{ className, style: { ... } }` for React via `configureCoatx({ classProp: "className" })`.
- **No global CSS reset** — scoped semantic `oklch` tokens and atomic classes only, so `coatx` coexists with existing stylesheets (e.g. daisyUI).

## Install

```sh
bun add coatx
```

## Usage (zero compiler required)

Import the pre-compiled stylesheet once, apply a scoped theme, and spread recipe attributes onto native HTML elements or `@ilha/ui-sdk` parts:

```tsx
import "coatx/styles.css";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import { button } from "coatx/button";
import { card, cardContent, cardHeader, cardTitle } from "coatx/card";
import {
  segmentedControl,
  segmentedControlItem,
} from "coatx/segmented-control";
import { theme } from "coatx/themes";

export function AppearanceCard() {
  return (
    <section
      {...theme("dark", {
        primary: "oklch(0.62 0.21 255)",
        ring: "oklch(0.62 0.21 255)",
      })}
    >
      <div {...card()}>
        <div {...cardHeader()}>
          <h2 {...cardTitle()}>Appearance</h2>
        </div>
        <div {...cardContent()}>
          <SegmentedControl {...segmentedControl()} defaultValue="system">
            <SegmentedControlItem
              value="system"
              class={(state) =>
                segmentedControlItem({ checked: state.checked }).class
              }
            >
              System
            </SegmentedControlItem>
            <SegmentedControlItem
              value="light"
              class={(state) =>
                segmentedControlItem({ checked: state.checked }).class
              }
            >
              Light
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
          <button type="button" {...button({ variant: "outline", size: "sm" })}>
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}
```

## Usage (StyleX-compiled apps)

Import compiled style maps and `tokens.stylex` directly:

```ts
import * as stylex from "@stylexjs/stylex";
import { buttonStyles } from "coatx/button";
import { colors } from "coatx/tokens.stylex";

export const brandTheme = stylex.createTheme(colors, {
  primary: "oklch(0.62 0.21 255)",
  ring: "oklch(0.62 0.21 255)",
});

const custom = stylex.create({
  square: { borderRadius: 0 },
});

export const squarePrimaryButton = () =>
  stylex.attrs(buttonStyles.base, buttonStyles.variantDefault, custom.square);
```

## Component & token catalog

### Foundation

- `coatx/styles.css` — pre-compiled atomic CSS (no global resets)
- `coatx/config` — `configureCoatx`, `getCoatxConfig`, `resetCoatxConfig` (`class` vs `className`, `string` vs `object` styles)
- `coatx/tokens.stylex` (`coatx/tokens`) — `colors` (including `chart1`–`chart5`), `radii`, `fonts`, `shadows`, `motion`
- `coatx/themes.stylex` (`coatx/themes`) — `lightTheme`, `darkTheme`, `theme(mode, overrides?)`, `tokenOverrides(overrides)`

### Core & forms

- `coatx/button`, `coatx/button-group`, `coatx/input` (incl. `inputGroup`, `inputAddon`), `coatx/input-otp`, `coatx/textarea`, `coatx/label`, `coatx/field`
- `coatx/checkbox`, `coatx/switch`, `coatx/radio`, `coatx/select`, `coatx/native-select`, `coatx/combobox`, `coatx/calendar`, `coatx/slider`, `coatx/toggle` (incl. `toggleGroup`)
- `coatx/segmented-control`, `coatx/tabs`

### Layout, display & feedback

- `coatx/aspect-ratio`, `coatx/card`, `coatx/carousel`, `coatx/chart`, `coatx/badge`, `coatx/separator`
- `coatx/alert`, `coatx/avatar`, `coatx/empty`, `coatx/item`, `coatx/kbd`, `coatx/progress`, `coatx/resizable`, `coatx/scroll-area`, `coatx/skeleton`, `coatx/spinner`, `coatx/table`, `coatx/typography`

### Overlays, menus & navigation

- `coatx/dialog` (covers `AlertDialog`), `coatx/drawer`, `coatx/sheet`, `coatx/popover`, `coatx/tooltip`, `coatx/hover-card`, `coatx/toast` (covers `Sonner`)
- `coatx/menu` (covers `DropdownMenu`, `ContextMenu`, `Menubar`), `coatx/navigation-menu`, `coatx/sidebar`, `coatx/accordion`, `coatx/collapsible`, `coatx/command`, `coatx/pagination`, `coatx/breadcrumb`

## Documentation & Sink

- Live docs: [ilhajs.github.io/coatx](https://ilhajs.github.io/coatx/) (built with [Blume](https://useblume.dev) + `@ilha/astro`)
- Interactive sink: [ilhajs.github.io/coatx/sink](https://ilhajs.github.io/coatx/sink)

`website/` hosts the Blume documentation site (with live `@ilha/astro` component previews) and the Apache-2.0 port of `ui-sdk.dev/sink` under `website/src/sink/` (excluded from npm `files`, see [website/src/sink/LICENSE](./website/src/sink/LICENSE) and [website/src/sink/NOTICE.md](./website/src/sink/NOTICE.md)):

- `bun run docs:dev` — run Blume dev server locally
- `bun run docs:validate` — validate docs links and MDX syntax
- `bun run docs:build` — build `coatx` + static docs & sink into `website/dist`

## Development

- `bun run build` — compile StyleX recipes, `dist/styles.css`, and `.d.ts`
- `bun run test` — build + unit, dual-mode StyleX, type-anchor, and `@ilha/ui-sdk` tests
- `bun run typecheck` — `tsc --noEmit`
- `bun run check` / `bun run fix` — Ultracite (`oxlint` + `oxfmt`)

## License

[MIT](./LICENSE) for the published `coatx` library (`src/` and `dist/`). See [NOTICE.md](./NOTICE.md) for shadcn/ui & Basecoat MIT notices. The unpublished sink demo in `website/src/sink/` carries its own Apache-2.0 [LICENSE](./website/src/sink/LICENSE) and [NOTICE.md](./website/src/sink/NOTICE.md).
