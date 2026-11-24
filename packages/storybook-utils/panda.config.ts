import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  presets: ["@pandacss/preset-base", "@pandacss/preset-panda"],
  include: ["src/**/*.{ts,tsx}"],
  exclude: ["src/**/*.test.ts"],
  outdir: "styled-system",
  prefix: "sbu",
  preflight: false,
  strictTokens: true,
});
