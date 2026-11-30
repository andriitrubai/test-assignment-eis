import { workspaceRoot } from "@nx/devkit";
import { nxE2EPreset } from "@nx/playwright/preset";
import { defineConfig, devices } from "@playwright/test";

const desktopOnlySpecs = [
  "**/app.spec.ts",
  "**/keyboard.spec.ts",
  "**/search.spec.ts",
  "**/navigation-desktop.spec.ts",
  "**/language.spec.ts",
  "**/catalog.spec.ts",
  "**/reduced-motion.spec.ts",
];

const mobileOnlySpecs = ["**/navigation-mobile.spec.ts"];

const baseURL = process.env["BASE_URL"] ?? "http://localhost:3000";

export default defineConfig({
  ...nxE2EPreset(import.meta.dirname, { testDir: "./src" }),
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  webServer: {
    command: "docker compose up --build",
    url: baseURL,
    reuseExistingServer: true,
    cwd: workspaceRoot,
    timeout: 600_000,
    gracefulShutdown: { signal: "SIGINT", timeout: 60_000 },
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
      testIgnore: mobileOnlySpecs,
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], viewport: { width: 375, height: 812 } },
      testIgnore: desktopOnlySpecs,
    },
  ],
});
