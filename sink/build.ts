import { access, copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";

import { transformAsync } from "@babel/core";
import stylexBabelPlugin from "@stylexjs/babel-plugin";
import type { BunPlugin } from "bun";

const sinkDir = import.meta.dirname;
const rootDir = resolve(sinkDir, "..");
const distCssPath = join(rootDir, "dist", "styles.css");
const require = createRequire(import.meta.url);
const geistFontsDir = join(
  dirname(require.resolve("geist/package.json")),
  "dist",
  "fonts"
);

/** Geist woff2 files served next to the page (SIL OFL, geist npm package). */
const fonts: [string, string][] = [
  ["geist-sans/Geist-Variable.woff2", "Geist-Variable.woff2"],
  ["geist-mono/GeistMono-Variable.woff2", "GeistMono-Variable.woff2"],
  ["geist-serif/GeistSerif-Regular.woff2", "GeistSerif-Regular.woff2"],
  ["geist-pixel/GeistPixel-Square.woff2", "GeistPixel-Square.woff2"],
];

const documentCss = `
      @font-face {
        font-family: "Geist";
        src: url("./fonts/Geist-Variable.woff2") format("woff2");
        font-style: normal;
        font-weight: 100 900;
        font-display: swap;
      }
      @font-face {
        font-family: "Geist Mono";
        src: url("./fonts/GeistMono-Variable.woff2") format("woff2");
        font-style: normal;
        font-weight: 100 900;
        font-display: swap;
      }
      @font-face {
        font-family: "Geist Serif Regular";
        src: url("./fonts/GeistSerif-Regular.woff2") format("woff2");
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }
      @font-face {
        font-family: "Geist Pixel Square";
        src: url("./fonts/GeistPixel-Square.woff2") format("woff2");
        font-style: normal;
        font-weight: 500;
        font-display: swap;
      }
      :root {
        --font-geist: "Geist";
        --font-geist-mono: "Geist Mono";
        --font-geist-serif-regular: "Geist Serif Regular";
        --font-geist-pixel-square: "Geist Pixel Square";
      }
      html,
      body {
        margin: 0;
        padding: 0;
        font-family: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .sink {
        box-sizing: border-box;
      }
`;

const loaders: Record<string, "js" | "jsx" | "ts" | "tsx"> = {
  ".js": "js",
  ".jsx": "jsx",
  ".mjs": "js",
  ".ts": "ts",
  ".tsx": "tsx",
};

interface StylexMetadata {
  stylex?: unknown[];
}

/**
 * Deterministic Bun plugin over `@stylexjs/babel-plugin`.
 * Collects rules per file in memory and emits CSS once after bundling finishes,
 * avoiding concurrent `writeFile` races in `@stylexjs/unplugin/bun`.
 */
const createSinkStylexPlugin = (
  rulesByFile: Map<string, unknown[]>
): BunPlugin => ({
  name: "coatx-sink-stylex",
  setup(build) {
    build.onLoad({ filter: /\/sink\/.*\.[jt]sx?$/u }, async (args) => {
      const source = await Bun.file(args.path).text();

      if (!source.includes("@stylexjs/stylex")) {
        return undefined;
      }

      const isTsx = args.path.endsWith(".tsx");

      const transformed = await transformAsync(source, {
        babelrc: false,
        configFile: false,
        filename: args.path,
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
                rootDir,
                type: "commonJS",
              },
            },
          ],
        ],
      });

      const meta = transformed?.metadata as StylexMetadata | undefined;

      if (Array.isArray(meta?.stylex) && meta.stylex.length > 0) {
        rulesByFile.set(args.path, meta.stylex);
      }

      return {
        contents: transformed?.code ?? source,
        loader: loaders[extname(args.path)] ?? "ts",
      };
    });
  },
});

const ensureCoatxBuilt = async (): Promise<void> => {
  try {
    await access(distCssPath);
  } catch {
    const proc = Bun.spawnSync(["bun", "scripts/build.ts"], {
      cwd: rootDir,
      stderr: "inherit",
      stdout: "inherit",
    });

    if (proc.exitCode !== 0) {
      throw new Error(`coatx build failed with exit code ${proc.exitCode}`);
    }
  }
};

/** Bundle the sink app with coatx + StyleX and write a static site into `outDir` (default `sink/`). */
export const buildSink = async (outDir: string = sinkDir): Promise<void> => {
  await ensureCoatxBuilt();
  await mkdir(outDir, { recursive: true });
  const stylexCssPath = join(outDir, "stylex.css");
  const coatxCssOutPath = join(outDir, "coatx.css");
  await copyFile(distCssPath, coatxCssOutPath);

  const rulesByFile = new Map<string, unknown[]>();

  const result = await Bun.build({
    entrypoints: [join(sinkDir, "main.tsx")],
    external: [],
    minify: true,
    sourcemap: "none",
    target: "browser",
    plugins: [createSinkStylexPlugin(rulesByFile)],
  });

  if (!result.success) {
    for (const log of result.logs) {
      console.error(log);
    }

    throw new Error("example bundle failed");
  }

  const allRules = [...rulesByFile.keys()]
    .sort()
    .flatMap((file) => rulesByFile.get(file) ?? []);

  const stylexCss =
    allRules.length > 0
      ? stylexBabelPlugin.processStylexRules(allRules, { useLayers: false })
      : "";

  await writeFile(stylexCssPath, stylexCss, "utf8");

  const bundle = await result.outputs[0].text();

  const tileCssFiles = (await readdir(join(sinkDir, "tiles")))
    .filter((file) => file.endsWith(".css"))
    .sort();

  const links = [
    `    <link rel="stylesheet" href="./coatx.css" />`,
    `    <link rel="stylesheet" href="./bento.css" />`,
    ...tileCssFiles.map(
      (file) => `    <link rel="stylesheet" href="./tiles/${file}" />`
    ),
    `    <link rel="stylesheet" href="./stylex.css" />`,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sink · coatx + @ilha/ui-sdk</title>
    <meta
      name="description"
      content="Interactive component sink built with coatx (shadcn/ui ported to StyleX) and @ilha/ui-sdk."
    />
    <style>${documentCss}    </style>
${links}
  </head>
  <body>
    <div id="app"></div>
    <script type="module">${bundle}</script>
  </body>
</html>
`;

  await writeFile(join(outDir, "index.html"), html);

  const fontsDir = join(outDir, "fonts");
  await mkdir(fontsDir, { recursive: true });

  for (const [from, to] of fonts) {
    await copyFile(join(geistFontsDir, from), join(fontsDir, to));
  }

  // When building into a separate output directory (e.g. GitHub Pages), copy
  // the sink stylesheets alongside index.html and disable Jekyll processing.
  if (resolve(outDir) !== resolve(sinkDir)) {
    const outTilesDir = join(outDir, "tiles");
    await mkdir(outTilesDir, { recursive: true });
    await copyFile(join(sinkDir, "bento.css"), join(outDir, "bento.css"));

    for (const file of tileCssFiles) {
      await copyFile(join(sinkDir, "tiles", file), join(outTilesDir, file));
    }

    await writeFile(join(outDir, ".nojekyll"), "");
  }
};

if (import.meta.main) {
  const outIdx = process.argv.indexOf("--out");

  const outDir =
    outIdx !== -1 && process.argv[outIdx + 1]
      ? resolve(process.argv[outIdx + 1])
      : sinkDir;

  await buildSink(outDir);
}
