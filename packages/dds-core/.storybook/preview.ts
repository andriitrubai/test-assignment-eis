import { ddsThemeToolbar } from "@eis/storybook-utils";
import type { Preview, ReactRenderer } from "@storybook/react-vite";
import { ddsPreset } from "../src";
import "@eis/dds-fonts/fonts.css";
import "@eis/storybook-utils/styles.css";
import "./preview.css";

const toolbar = ddsThemeToolbar<ReactRenderer>(Object.keys(ddsPreset.themes ?? {}));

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
