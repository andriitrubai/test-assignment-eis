import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { figmaStaticDirs } from "@eis/figma-testing/storybook";
import pandacss from "@pandacss/vite";
import type { StorybookConfig } from "@storybook/nextjs-vite";
import { mergeConfig } from "vite";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-designs",
    "@storybook/addon-mcp",
    "@storybook/addon-vitest",
  ],
  framework: "@storybook/nextjs-vite",
  core: { disableTelemetry: true },
  staticDirs: ["../public", ...figmaStaticDirs(join(projectRoot, "test-output/figma"))],
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      plugins: [pandacss({ cwd: projectRoot, configPath: "panda.storybook.config.ts", codegen: false })],
    }),
};

export default config;
