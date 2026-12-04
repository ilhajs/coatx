// Sink entry: interactive showcase for coatx (shadcn/ui ported to StyleX) + @ilha/ui-sdk.
import { OverlayHost } from "@ilha/ui-sdk/overlays";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import * as stylex from "@stylexjs/stylex";
import { atom, mount, watch } from "ilha";

import { badge } from "../dist/badge.js";
import { button } from "../dist/button.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import { theme } from "../dist/themes.stylex.js";
import type { ColorTokenOverrides, ThemeMode } from "../dist/themes.stylex.js";
import { colors as coatxColors, radii } from "../dist/tokens.stylex.js";
import { SinkPage } from "./sink-page.tsx";
import { colors as sinkColors, fonts, motion } from "./tokens.stylex.ts";

// Keep sink tokens in the bundle graph so Bun loads them through the StyleX plugin.
void [sinkColors, fonts, motion];

interface AccentPreset {
  id: string;
  label: string;
  swatch: string;
  light?: ColorTokenOverrides;
  dark?: ColorTokenOverrides;
}

const ACCENTS: AccentPreset[] = [
  {
    id: "neutral",
    label: "Neutral",
    swatch: "oklch(0.205 0 0)",
  },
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
  {
    id: "rose",
    label: "Rose",
    swatch: "oklch(0.59 0.22 14)",
    light: {
      primary: "oklch(0.57 0.22 14)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.64 0.21 14)",
    },
    dark: {
      primary: "oklch(0.68 0.21 14)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.68 0.21 14)",
    },
  },
];

const styles = stylex.create({
  shell: {
    backgroundColor: coatxColors.background,
    color: coatxColors.foreground,
    minHeight: "100vh",
    transitionDuration: "180ms",
    transitionProperty: "background-color, color",
  },
  header: {
    backdropFilter: "blur(10px)",
    backgroundColor: `color-mix(in oklab, ${coatxColors.background} 86%, transparent)`,
    borderBottomColor: coatxColors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    position: "sticky",
    top: 0,
    zIndex: 20,
  },
  headerInner: {
    alignItems: "center",
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    marginInline: "auto",
    maxWidth: 1480,
    minHeight: 60,
    paddingBlock: 8,
    paddingInline: {
      default: 28,
      "@media (max-width: 640px)": 16,
    },
  },
  brand: {
    alignItems: "center",
    display: "flex",
    flexShrink: 0,
    gap: 10,
  },
  brandLink: {
    color: coatxColors.foreground,
    fontFamily: fonts.sans,
    fontSize: 16,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    textDecoration: "none",
  },
  brandSep: {
    color: coatxColors.mutedForeground,
    fontSize: 16,
    opacity: 0.45,
  },
  brandPill: {
    alignItems: "center",
    color: coatxColors.foreground,
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: 15,
    fontWeight: 700,
    gap: 6,
    letterSpacing: "-0.02em",
    textDecoration: "none",
  },
  nav: {
    alignItems: "center",
    display: {
      default: "flex",
      "@media (max-width: 860px)": "none",
    },
    gap: 20,
    marginLeft: 20,
  },
  navLink: {
    color: {
      default: coatxColors.mutedForeground,
      ":hover": coatxColors.foreground,
    },
    fontFamily: fonts.sans,
    fontSize: 14,
    textDecoration: "none",
    transitionDuration: "120ms",
    transitionProperty: "color",
  },
  navLinkCurrent: {
    color: coatxColors.foreground,
    fontWeight: 500,
  },
  actions: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    marginLeft: "auto",
  },
  swatches: {
    alignItems: "center",
    backgroundColor: coatxColors.muted,
    borderRadius: radii.lg,
    display: "inline-flex",
    gap: 4,
    paddingBlock: 4,
    paddingInline: 6,
  },
  swatch: {
    appearance: "none",
    borderColor: "transparent",
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 2,
    boxSizing: "border-box",
    cursor: "pointer",
    height: 18,
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    transitionDuration: "120ms",
    transitionProperty: "transform, border-color",
    width: 18,
  },
  swatchActive: {
    borderColor: coatxColors.foreground,
    transform: "scale(1.12)",
  },
  ctaLink: {
    textDecoration: "none",
  },
  footerInner: {
    boxSizing: "border-box",
    color: coatxColors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: 13,
    marginInline: "auto",
    maxWidth: 1480,
    paddingBottom: {
      default: 40,
      "@media (max-width: 640px)": 32,
    },
    paddingInline: {
      default: 28,
      "@media (max-width: 640px)": 16,
    },
    paddingTop: 0,
  },
  footerCopy: {
    borderTopColor: coatxColors.border,
    borderTopStyle: "solid",
    borderTopWidth: 1,
    marginBlock: 0,
    paddingTop: 20,
  },
  footerLink: {
    color: coatxColors.foreground,
    textDecoration: "underline",
    textUnderlineOffset: 2,
  },
});

const joinClass = (...parts: (string | undefined)[]): string =>
  parts.filter(Boolean).join(" ");

const resolveShellTheme = (mode: ThemeMode, accentId: string) => {
  const activeAccent =
    ACCENTS.find((preset) => preset.id === accentId) ?? ACCENTS[0];
  const overrides = mode === "dark" ? activeAccent.dark : activeAccent.light;
  const rootTheme = theme(mode, overrides);
  const shellAttrs = stylex.attrs(styles.shell);
  const accentCssVar =
    activeAccent.id === "neutral"
      ? ""
      : `--sink-accent:${overrides?.primary ?? activeAccent.swatch}`;

  return {
    activeAccent,
    className: joinClass(rootTheme.class, shellAttrs.class),
    style: [rootTheme.style, accentCssVar].filter(Boolean).join(";"),
  };
};

let shellEl: HTMLDivElement | null = null;

function ThemeControls() {
  const mode = atom<ThemeMode>("light");
  const accentId = atom("neutral");

  const applyTheme = () => {
    if (!shellEl) {
      return;
    }

    const currentMode = mode();
    const resolved = resolveShellTheme(currentMode, accentId());
    shellEl.setAttribute("data-mode", currentMode);
    shellEl.setAttribute("class", resolved.className);

    if (resolved.style) {
      shellEl.setAttribute("style", resolved.style);
    } else {
      shellEl.removeAttribute("style");
    }
  };

  watch(mode, () => {
    applyTheme();
  });

  watch(accentId, () => {
    applyTheme();
  });

  const currentMode = mode();
  const activeId = accentId();

  return (
    <div {...stylex.attrs(styles.actions)}>
      <div
        {...stylex.attrs(styles.swatches)}
        role="group"
        aria-label="Accent color"
      >
        {ACCENTS.map((preset) => {
          const active = preset.id === activeId;

          return (
            <button
              key={preset.id}
              type="button"
              aria-label={`${preset.label} accent`}
              aria-pressed={active}
              title={preset.label}
              {...stylex.attrs(styles.swatch, active && styles.swatchActive)}
              style={`background-color:${preset.swatch}`}
              onclick={() => accentId.set(preset.id)}
            />
          );
        })}
      </div>
      <SegmentedControl
        aria-label="Theme mode"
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
          class={(state) =>
            segmentedControlItem({ checked: state.checked, size: "sm" }).class
          }
        >
          Light
        </SegmentedControlItem>
        <SegmentedControlItem
          value="dark"
          class={(state) =>
            segmentedControlItem({ checked: state.checked, size: "sm" }).class
          }
        >
          Dark
        </SegmentedControlItem>
      </SegmentedControl>
      <a
        {...button({
          class: stylex.attrs(styles.ctaLink).class,
          size: "sm",
          variant: "default",
        })}
        href="https://github.com/ilhajs/coatx"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>
    </div>
  );
}

function App() {
  const initial = resolveShellTheme("light", "neutral");

  return (
    <div
      ref={(el) => {
        shellEl = el;
      }}
      data-mode="light"
      class={initial.className}
      style={initial.style || undefined}
    >
      <header {...stylex.attrs(styles.header)}>
        <div {...stylex.attrs(styles.headerInner)}>
          <div {...stylex.attrs(styles.brand)}>
            <a
              {...stylex.attrs(styles.brandLink)}
              href="https://ilha.build"
              target="_blank"
              rel="noreferrer"
            >
              ilha
            </a>
            <span {...stylex.attrs(styles.brandSep)} aria-hidden="true">
              /
            </span>
            <a {...stylex.attrs(styles.brandPill)} href="./">
              coatx <span {...badge({ variant: "outline" })}>StyleX</span>
            </a>
          </div>
          <nav {...stylex.attrs(styles.nav)} aria-label="Links">
            <a
              {...stylex.attrs(styles.navLink, styles.navLinkCurrent)}
              href="./"
              aria-current="page"
            >
              All tiles
            </a>
            <a {...stylex.attrs(styles.navLink)} href="?only=coatx">
              CoatX showcase
            </a>
            <a
              {...stylex.attrs(styles.navLink)}
              href="https://ui-sdk.dev/sink"
              target="_blank"
              rel="noreferrer"
            >
              Upstream
            </a>
            <a
              {...stylex.attrs(styles.navLink)}
              href="https://ilha.build"
              target="_blank"
              rel="noreferrer"
            >
              Ilha
            </a>
          </nav>
          <ThemeControls />
        </div>
      </header>
      <SinkPage />
      <OverlayHost />
      <footer>
        <div {...stylex.attrs(styles.footerInner)}>
          <p {...stylex.attrs(styles.footerCopy)}>
            Styled with{" "}
            <a
              {...stylex.attrs(styles.footerLink)}
              href="https://github.com/ilhajs/coatx"
              target="_blank"
              rel="noreferrer"
            >
              coatx
            </a>{" "}
            (shadcn/ui →{" "}
            <a
              {...stylex.attrs(styles.footerLink)}
              href="https://stylexjs.com"
              target="_blank"
              rel="noreferrer"
            >
              StyleX
            </a>
            ) over{" "}
            <a
              {...stylex.attrs(styles.footerLink)}
              href="https://github.com/ilhajs/ilha/tree/main/packages/ui-sdk"
              target="_blank"
              rel="noreferrer"
            >
              @ilha/ui-sdk
            </a>
            . Bento sink ported from{" "}
            <a
              {...stylex.attrs(styles.footerLink)}
              href="https://ui-sdk.dev/sink"
              target="_blank"
              rel="noreferrer"
            >
              ui-sdk.dev/sink
            </a>{" "}
            (
            <a
              {...stylex.attrs(styles.footerLink)}
              href="https://github.com/vercel-labs/ui"
              target="_blank"
              rel="noreferrer"
            >
              vercel-labs/ui
            </a>
            , Apache-2.0).
          </p>
        </div>
      </footer>
    </div>
  );
}

mount(document.querySelector("#app")!, App);
