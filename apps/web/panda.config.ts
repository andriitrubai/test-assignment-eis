import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  designSystem: "@eis/dds-ui",
  include: ["src/**/*.{ts,tsx}"],
  exclude: ["src/**/*.stories.tsx"],
  jsxFramework: "react",
  strictTokens: true,
  staticCss: {
    recipes: {
      richText: [
        {
          preset: ["*"],
          color: ["*"],
          level: ["*"],
          conditions: ["base", "xs", "sm", "md", "lg", "xl"],
        },
      ],
    },
  },
});
