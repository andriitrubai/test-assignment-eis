import { defineConfig } from "@pandacss/dev";
import config from "./panda.config.ts";

export default defineConfig({
  ...config,
  exclude: ["src/**/*.stories.tsx"],
  staticCss: {},
});
