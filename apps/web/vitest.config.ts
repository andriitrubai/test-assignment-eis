import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const viewports = [
  { name: "mobile", width: 390 },
  { name: "desktop", width: 1440 },
] as const;

export default defineConfig({
  test: {
    passWithNoTests: true,
    projects: [
      {
        plugins: [react()],
        resolve: {
          tsconfigPaths: true,
          alias: { "server-only": join(projectRoot, "node_modules/server-only/empty.js") },
        },
        test: {
          name: "unit",
          environment: "node",
          include: ["src/**/*.test.{ts,tsx}"],
          server: { deps: { inline: ["next-intl"] } },
        },
      },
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
