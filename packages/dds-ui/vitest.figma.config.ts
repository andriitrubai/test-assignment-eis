import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createFigmaCommands } from "@eis/figma-testing/node";
import pandacss from "@pandacss/vite";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

const projectRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), pandacss({ cwd: projectRoot, codegen: false })],
  test: {
    name: "figma",
    include: ["test/figma/**/*.test.tsx"],
    setupFiles: ["test/figma/setup.ts"],
    browser: {
      enabled: true,
      provider: playwright({ contextOptions: { deviceScaleFactor: 2 } }),
      headless: true,
      screenshotFailures: false,
      instances: [{ browser: "chromium", viewport: { width: 1440, height: 900 } }],
      commands: createFigmaCommands({ outputDir: join(projectRoot, "test-output/figma") }),
    },
  },
});
