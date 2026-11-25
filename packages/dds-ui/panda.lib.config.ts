import { defineConfig } from "@pandacss/dev";
import config from "./panda.config";

export default defineConfig({
  ...config,
  exclude: ["src/**/*.stories.tsx", "src/**/__figma__/**"],
  staticCss: {},
});
