import { defineConfig } from "@pandacss/dev";
import { ddsPreset } from "./src";

export default defineConfig({
  presets: ["@pandacss/preset-base", ddsPreset],
  include: ["src/**/*.ts"],
  exclude: ["src/stories/**"],
  outdir: "styled-system",
  preflight: true,
  strictTokens: true,
});
