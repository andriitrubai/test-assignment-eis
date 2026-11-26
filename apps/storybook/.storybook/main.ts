import type { StorybookConfig } from "@storybook/react-vite";

const composed = {
  "dds-core": { title: "DDS Core", port: 6010, path: "core" },
  "dds-ui": { title: "DDS UI", port: 6007, path: "ui" },
  "dds-assets": { title: "DDS Assets", port: 6008, path: "assets" },
  "dds-branding": { title: "DDS Branding", port: 6011, path: "branding" },
  web: { title: "Web app", port: 6009, path: "web" },
} as const;

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-designs"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  refs: (_config, { configType }) =>
    Object.fromEntries(
      Object.entries(composed).map(([id, { title, port, path }]) => [
        id,
        { title, url: configType === "DEVELOPMENT" ? `http://localhost:${port}` : `/${path}`, expanded: true },
      ]),
    ),
};

export default config;
