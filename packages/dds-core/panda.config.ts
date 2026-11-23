import { defineConfig } from "@pandacss/dev";
import { ddsPreset } from "./src/index.ts";

export default defineConfig({
  presets: ["@pandacss/preset-base", ddsPreset],
  include: ["src/**/*.ts"],
  outdir: "styled-system",
  preflight: true,
  strictTokens: true,
});
