import { defineConfig } from "@pandacss/dev";

import { navbarScrollOffsetVar } from "./src/domains/app/modules/app-shell/lib/app-shell-navbar";

export default defineConfig({
  designSystem: "@eis/dds-ui",
  include: ["src/**/*.{ts,tsx}"],
  exclude: ["src/**/*.stories.tsx"],
  jsxFramework: "react",
  strictTokens: true,
  globalCss: {
    extend: {
      html: {
        scrollPaddingTop: `var(${navbarScrollOffsetVar}, {sizes.layout.navbar.scroll-offset-fallback})`,
      },
    },
  },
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
