import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { figmaStaticDirs } from "@eis/figma-testing/storybook";
import pandacss from "@pandacss/vite";
import type { StorybookConfig } from "@storybook/react-vite";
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
  framework: "@storybook/react-vite",
  staticDirs: figmaStaticDirs(join(projectRoot, "test-output/figma")),
  core: { disableTelemetry: true },
  viteFinal: (viteConfig) => mergeConfig(viteConfig, { plugins: [pandacss({ cwd: projectRoot, codegen: false })] }),
};

export default config;
