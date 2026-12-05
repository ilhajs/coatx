# coatx

Framework-neutral **shadcn/ui** styling ported to [StyleX](https://stylexjs.com/) — inspired by [Basecoat](https://github.com/hunvreus/basecoat) and shadcn/ui's Tailwind v4 `oklch` design tokens.

- **Zero-compiler recipes** — import `coatx/styles.css`, spread `{ class, style }` onto any element. No Babel plugin, no PostCSS setup.
- **Framework-neutral** — zero dependency on Ilha, React, Solid, or `@ilha/ui-sdk`. Recipes emit `{ class, style }` everywhere; React converts via `reactProps` from `coatx/react`.
- **Headless-ready** — stateful styles match native pseudo-classes and `data-*` / ARIA attributes from Radix, Ark, Base UI, React Aria, Headless UI, and native HTML.
- **No global CSS reset** — scoped semantic `oklch` tokens and atomic classes only, so `coatx` coexists with existing stylesheets (e.g. daisyUI).

## Install

```sh
bun add coatx
```

## Usage (any framework)

Import the pre-compiled stylesheet once, apply a scoped theme, and spread recipe attributes:

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";
import { theme } from "coatx/themes.stylex";

export function Actions() {
  return (
    <div {...theme("dark")}>
      <button type="button" {...button({ variant: "default" })}>
        Save
      </button>
      <button type="button" {...button({ variant: "outline" })}>
        Cancel
      </button>
    </div>
  );
```

`coatx/styles.css` is fully layered (StyleX's standard `@layer priority1` … `priority7`), so any unlayered app CSS such as `.my-btn{padding-inline:2rem}` overrides it with no `!important`.

With Tailwind v4, import coatx into a named layer and pin the order once, so coatx sits above Tailwind's preflight (`base`) and below `utilities`:

```css
@layer theme, base, coatx, components, utilities;
@import "tailwindcss";
@import "coatx/styles.css" layer(coatx);
```

Without the `@layer` line, whichever stylesheet loads first declares its layers first: coatx-first lets Tailwind's preflight reset button padding and backgrounds, Tailwind-first puts coatx above your utilities. Apps that compile their own StyleX should skip `layer(coatx)` and follow the [StyleX guide](https://ilhajs.github.io/coatx/getting-started/stylex) instead.

This works as-is in plain HTML, Ilha, Preact, Solid, Vue, Svelte, Astro, Lit, and SSR strings — see [Other frameworks](https://ilhajs.github.io/coatx/getting-started/frameworks) and [Plain HTML](https://ilhajs.github.io/coatx/getting-started/vanilla-html). Native elements like `<input type="checkbox">`, `<details>`, and `<dialog>` pick up checked/open/disabled/validity styling automatically.

## React

React needs `className` and object `style`, so convert with `reactProps` from `coatx/react`:

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";
import { reactProps } from "coatx/react";

export function SaveButton() {
  return (
    <button type="button" {...reactProps(button({ variant: "default" }))}>
      Save changes
    </button>
  );
}
```

Works with Base UI parts directly, Radix/Ark `data-state` / `data-highlighted` attributes automatically, and React Aria render props via JS boolean props — see [React](https://ilhajs.github.io/coatx/getting-started/react).

## Preact

Preact accepts `class` natively, so recipes spread directly with no adapter:

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";

export const SaveButton = () => (
  <button type="button" {...button({ variant: "outline" })}>
    Save changes
  </button>
);
```

## Solid

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";

export const SaveButton = () => (
  <button type="button" {...button({ variant: "outline" })}>
    Save changes
  </button>
);
```

Stateful recipes take plain JS booleans, which compose with Solid signals: `toggle({ pressed: on() })`.

## Vue

```vue
<script setup lang="ts">
import "coatx/styles.css";
import { button } from "coatx/button";
</script>

<template>
  <button type="button" v-bind="button({ variant: 'outline' })">
    Save changes
  </button>
</template>
```

## Svelte

```svelte
<script lang="ts">
  import "coatx/styles.css";
  import { button } from "coatx/button";
</script>

<button type="button" {...button({ variant: "outline" })}>Save changes</button>
```

## Astro

Astro templates accept `class` and `style` directly:

```astro
---
import "coatx/styles.css";
import { button } from "coatx/button";
---

<button type="button" {...button({ variant: "outline" })}>Save changes</button>
```

## Ilha (+ @ilha/ui-sdk)

`coatx` has zero runtime coupling to `@ilha/ui-sdk`, yet every recipe maps onto its state callbacks (`state.checked`, `state.selected`, `state.highlighted`, `state.pressed`, `state.open`):

```bash
bun add coatx ilha @ilha/ui-sdk @ui-sdk/core@0.1.0-beta.23 effect
```

```tsx
import "coatx/styles.css";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import {
  segmentedControl,
  segmentedControlItem,
} from "coatx/segmented-control";
import { theme } from "coatx/themes.stylex";

export const Appearance = () => (
  <div {...theme("dark")}>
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
    </SegmentedControl>
  </div>
);
```

Hydrate islands in Astro with `@ilha/astro` — see [Ilha UI SDK & Astro](https://ilhajs.github.io/coatx/getting-started/ilha-ui-sdk).

## Theming

`theme(mode, overrides?, extra?)` scopes light/dark tokens to any container, with grouped overrides:

```tsx
import { theme } from "coatx/themes.stylex";

export function BrandPanel() {
  return (
    <section
      {...theme("dark", {
        colors: {
          primary: "oklch(0.62 0.21 255)",
          ring: "oklch(0.62 0.21 255)",
        },
        radii: { lg: "0.75rem" },
        radius: "0.625rem",
        fonts: { sans: "Inter, sans-serif" },
        shadows: { md: "0 4px 12px rgb(0 0 0 / 0.15)" },
        motion: { easeOut: "cubic-bezier(0.22, 1, 0.36, 1)" },
      })}
    >
      {/* Every coatx recipe inside inherits this scoped theme */}
    </section>
  );
}
```

`radius` mirrors shadcn's `--radius` (explicit `radii` entries win). See [Theming](https://ilhajs.github.io/coatx/getting-started/theming).

## StyleX compiler users

Apps that already compile StyleX import tokens from `coatx/tokens.stylex` — the `.stylex` extension is required, because the Babel plugin only resolves token files ending in `.stylex`:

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

See [StyleX compiler mode](https://ilhajs.github.io/coatx/getting-started/stylex).

## Component & token catalog

### Foundation

- `coatx/styles.css` — pre-compiled atomic CSS (no global resets)
- `coatx/react` — `reactProps` (`class`/`style` → `className`/object `style` for React)
- `coatx/tokens.stylex` — `colors` (including `chart1`–`chart5`), `radii`, `fonts`, `shadows`, `motion`
- `coatx/themes` — `lightTheme`, `darkTheme`, `theme(mode, overrides?, extra?)`, `tokenOverrides(overrides)`, `tokenOverrideVars(overrides)`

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
