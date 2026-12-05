import { readFile } from "node:fs/promises";
import path from "node:path";

import { transformAsync } from "@babel/core";
import ilha from "@ilha/astro";
import stylexBabelPlugin from "@stylexjs/babel-plugin";
import type { AstroIntegration } from "astro";
import { defineConfig } from "blume";

const HERE = import.meta.dirname;
const REPO_ROOT = path.resolve(HERE, "..");
const VIRTUAL_STYLEX_ID = "virtual:sink-stylex.css";
const RESOLVED_VIRTUAL_STYLEX_ID = `\0${VIRTUAL_STYLEX_ID}`;

const SINK_STYLEX_FILES = [
  path.join(HERE, "src/sink/tokens.stylex.ts"),
  path.join(HERE, "src/sink/SinkApp.tsx"),
  path.join(HERE, "src/sink/tile.tsx"),
  path.join(HERE, "src/sink/filter.tsx"),
  path.join(HERE, "src/sink/tiles/reference.tsx"),
  path.join(HERE, "src/sink/tiles/coatx.tsx"),
];

interface StylexMetadata {
  stylex?: unknown[];
}

const transformStylexFile = async (
  code: string,
  filename: string
): Promise<{ code: string; rules: unknown[] }> => {
  const isTsx = filename.endsWith(".tsx");

  const transformed = await transformAsync(code, {
    babelrc: false,
    configFile: false,
    filename,
    plugins: [
      ["@babel/plugin-syntax-typescript", { isTSX: isTsx }],
      [
        stylexBabelPlugin,
        {
          dev: false,
          genConditionalClasses: true,
          runtimeInjection: false,
          treeshakeCompensation: true,
          unstable_moduleResolution: {
            rootDir: REPO_ROOT,
            type: "commonJS",
          },
        },
      ],
    ],
  });

  const meta = transformed?.metadata as StylexMetadata | undefined;

  return {
    code: transformed?.code ?? code,
    rules: Array.isArray(meta?.stylex) ? meta.stylex : [],
  };
};

/**
 * Deterministic Vite plugin for StyleX files in `website/src/sink/`.
 * Guarantees all sink StyleX files are compiled before emitting `virtual:sink-stylex.css`.
 */
const sinkStylexIntegration = (): AstroIntegration => ({
  name: "coatx-sink-stylex",
  hooks: {
    "astro:config:setup": ({ updateConfig }) => {
      const rulesByFile = new Map<string, unknown[]>();

      updateConfig({
        vite: {
          plugins: [
            {
              name: "coatx-sink-stylex-vite",
              enforce: "pre",
              resolveId(id) {
                if (id === VIRTUAL_STYLEX_ID) {
                  return RESOLVED_VIRTUAL_STYLEX_ID;
                }
                return undefined;
              },
              async load(id) {
                if (id !== RESOLVED_VIRTUAL_STYLEX_ID) {
                  return undefined;
                }

                for (const file of SINK_STYLEX_FILES) {
                  if (!rulesByFile.has(file)) {
                    const source = await readFile(file, "utf8");
                    const { rules } = await transformStylexFile(source, file);
                    rulesByFile.set(file, rules);
                  }
                }

                const allRules = SINK_STYLEX_FILES.flatMap(
                  (file) => rulesByFile.get(file) ?? []
                );

                return allRules.length > 0
                  ? stylexBabelPlugin.processStylexRules(allRules, {
                      useLayers: true,
                    })
                  : "/* sink stylex */";
              },
              async transform(code, id) {
                const cleanId = id.split("?")[0] ?? id;

                if (
                  !cleanId.includes("/src/sink/") ||
                  !/\.[jt]sx?$/u.test(cleanId) ||
                  !code.includes("@stylexjs/stylex")
                ) {
                  return undefined;
                }

                const { code: nextCode, rules } = await transformStylexFile(
                  code,
                  cleanId
                );

                rulesByFile.set(cleanId, rules);

                return { code: nextCode, map: null };
              },
            },
          ],
        },
      });
    },
  },
});

export default defineConfig({
  agents: { llmsTxt: true },
  deployment: {
    base: "/coatx",
    site: "https://ilhajs.github.io",
  },
  description:
    "Framework-neutral shadcn/ui styling ported to StyleX — ships pre-compiled atomic CSS, zero-compiler recipes, and composable StyleX tokens.",
  github: {
    dir: "website",
    owner: "ilhajs",
    repo: "coatx",
  },
  integrations: [ilha(), sinkStylexIntegration()],
  logo: "/logo.svg",
  markdown: {
    code: {
      theme: { dark: "catppuccin-mocha", light: "catppuccin-latte" },
    },
  },
  navigation: {
    sidebar: [
      {
        items: [
          "/",
          "/getting-started/installation",
          "/getting-started/theming",
          "/getting-started/vanilla-html",
          "/getting-started/react",
          "/getting-started/frameworks",
          "/getting-started/ilha-ui-sdk",
          "/getting-started/stylex",
          "/getting-started/headless-ui",
        ],
        label: "Getting Started",
      },
      {
        items: [
          "/components",
          {
            items: [
              "/components/button",
              "/components/button-group",
              "/components/input",
              "/components/input-otp",
              "/components/textarea",
              "/components/label",
              "/components/field",
              "/components/checkbox",
              "/components/switch",
              "/components/radio",
              "/components/select",
              "/components/native-select",
              "/components/combobox",
              "/components/calendar",
              "/components/date-picker",
              "/components/slider",
              "/components/toggle",
              "/components/segmented-control",
            ],
            label: "Forms & Inputs",
          },
          {
            items: [
              "/components/aspect-ratio",
              "/components/card",
              "/components/carousel",
              "/components/chart",
              "/components/badge",
              "/components/separator",
              "/components/alert",
              "/components/avatar",
              "/components/empty",
              "/components/item",
              "/components/kbd",
              "/components/progress",
              "/components/resizable",
              "/components/scroll-area",
              "/components/skeleton",
              "/components/spinner",
              "/components/table",
              "/components/typography",
            ],
            label: "Layout & Display",
          },
          {
            items: [
              "/components/dialog",
              "/components/drawer",
              "/components/sheet",
              "/components/popover",
              "/components/tooltip",
              "/components/hover-card",
              "/components/toast",
            ],
            label: "Overlays & Feedback",
          },
          {
            items: [
              "/components/tabs",
              "/components/menu",
              "/components/navigation-menu",
              "/components/sidebar",
              "/components/accordion",
              "/components/collapsible",
              "/components/command",
              "/components/pagination",
              "/components/breadcrumb",
            ],
            label: "Menus & Navigation",
          },
        ],
        label: "Components",
        root: "/components",
      },
    ],
    tabs: [
      { href: "/", label: "Docs", path: "/" },
      { href: "/components", label: "Components", path: "/components" },
      { href: "/sink", label: "Sink", path: "/sink" },
    ],
  },
  // Skip Blume's React compiler pass so Vite honors tsconfig `jsxImportSource: "ilha"`.
  react: { compiler: false },
  seo: {
    og: { enabled: false },
    robots: true,
    sitemap: true,
  },
  title: "coatx",
});
