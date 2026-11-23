import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  designSystem: "@eis/dds-core",
  include: ["src/**/*.{ts,tsx}"],
  jsxFramework: "react",
  strictTokens: true,
  staticCss: {
    recipes: "*",
  },
});
