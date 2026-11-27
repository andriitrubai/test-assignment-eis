import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  designSystem: "@eis/dds-ui",
  include: ["src/**/*.{ts,tsx}"],
  exclude: ["src/**/*.stories.tsx"],
  jsxFramework: "react",
  strictTokens: true,
  staticCss: {
    extend: {
      recipes: {
        richText: [
          {
            preset: ["*"],
            color: ["*"],
            level: ["*"],
            lists: ["*"],
            conditions: ["base", "xs", "sm", "md", "lg", "xl"],
          },
        ],
      },
    },
  },
});
