import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";

export default defineConfig({
  extends: [antiSlop, core],
  ignorePatterns: [
    ...(core.ignorePatterns ?? []),
    "dist/**",
    "dist-pages/**",
    // Third-party Apache-2.0 port of vercel-labs/ui sink demo (not published).
    "sink/**",
  ],
  overrides: [
    {
      files: ["src/index.ts"],
      rules: {
        "oxc/no-barrel-file": "off",
      },
    },
  ],
});
