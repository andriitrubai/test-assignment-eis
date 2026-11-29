import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const viewports = [
  { name: "base", width: 300 },
  { name: "xxs", width: 390 },
  { name: "xs", width: 700 },
  { name: "sm", width: 900 },
  { name: "md", width: 1100 },
  { name: "lg", width: 1440 },
  { name: "xl", width: 2000 },
] as const;

export default defineConfig({
  test: {
    passWithNoTests: true,
    projects: [
      {
        plugins: [storybookTest({ configDir: join(projectRoot, ".storybook") })],
        test: {
          name: "storybook",
          fileParallelism: false,
          setupFiles: [join(projectRoot, "test/viewport.setup.ts")],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: viewports.map(({ name, width }) => ({
              browser: "chromium",
              name: `storybook-${name}-${width}`,
              viewport: { width, height: 900 },
              provide: { viewport: { width, height: 900 } },
            })),
          },
        },
      },
    ],
  },
});
