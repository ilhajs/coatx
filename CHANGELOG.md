# Changelog

## 0.1.0-beta.1 (2026-12-05)

First public beta. Framework-neutral shadcn/ui styling on StyleX: pre-compiled atomic CSS, zero-compiler recipes, and composable StyleX tokens.

- Recipes return `{ class, style }` and nothing else — no `className` keys, no style objects in output. Passing `class` appends your classes; passing `style` (string or object) appends inline styles.
- New `coatx/react` adapter: `reactProps(attrs)` converts recipe output to `className` + a React style object. Everything else (HTML, Preact, Solid, Vue, Svelte, Astro, Ilha) consumes recipe output directly.
- Theming in override groups: `theme("dark", { colors: { primary } })`, plus `radii`, `radius` (single value derives the whole scale), `fonts`, `shadows`, and `motion`. Token overrides compose with the same shape.
- Stateful styles now also respond to the platform: native pseudo-classes (`:checked`, `:disabled`, …) and headless-library attributes (`data-state`, `aria-pressed`, …) in addition to the boolean props.
- Right-to-left support: spacing, position, and motion use logical properties, so `dir="rtl"` layouts mirror correctly.
- `dist/styles.css` is built with StyleX `useLayers: true` (standard `priority1`…`priority7` layers) instead of `:not(#\#)` specificity bumps, so unlayered app CSS overrides coatx without `!important` and StyleX apps compiled with `useLayers: true` share the same layers. With Tailwind v4, use `@layer theme, base, coatx, components, utilities;` plus `@import "coatx/styles.css" layer(coatx);`.
- Exports: added `coatx/react`, `coatx/tokens.stylex.js`, and `coatx/themes.stylex.js`; removed `coatx/config`, `coatx/tokens`, and `coatx/themes`. `@types/react` is an optional peer dependency.
