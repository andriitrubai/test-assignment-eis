import { documentAttributes } from "@eis/storybook-utils";
import type { Preview, ReactRenderer } from "@storybook/react-vite";
import { ddsPreset } from "../src";
import "@eis/dds-fonts/fonts.css";
import "@eis/storybook-utils/styles.css";
import "./preview.css";

const brandThemes = ["bay", ...Object.keys(ddsPreset.themes ?? {})];

const toolbar = documentAttributes<ReactRenderer>([
  {
    name: "brandTheme",
    attribute: "data-panda-theme",
    title: "Brand theme",
    icon: "paintbrush",
    items: brandThemes.map((theme) => ({ value: theme, title: theme })),
    defaultValue: "bay",
  },
  {
    name: "colorMode",
    attribute: "data-color-mode",
    title: "Color mode",
    icon: "contrast",
    items: ["light", "bold", "dark"].map((mode) => ({ value: mode, title: mode })),
    defaultValue: "light",
  },
]);

const preview: Preview = {
  globalTypes: toolbar.globalTypes,
  initialGlobals: toolbar.initialGlobals,
  decorators: toolbar.decorators,
  parameters: {
    options: {
      storySort: {
        order: ["Overview", "Foundations", ["Colors", ["Primitives", "Semantic", "Brand themes"], "*"]],
      },
    },
    a11y: { test: "error" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
