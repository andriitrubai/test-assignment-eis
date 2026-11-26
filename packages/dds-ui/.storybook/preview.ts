import { ddsPreset } from "@eis/dds-core";
import { ddsThemeToolbar } from "@eis/storybook-utils";
import type { Preview, ReactRenderer } from "@storybook/react-vite";
import "@eis/dds-fonts/fonts.css";
import "./preview.css";

const toolbar = ddsThemeToolbar<ReactRenderer>(Object.keys(ddsPreset.themes ?? {}));

const preview: Preview = {
  globalTypes: toolbar.globalTypes,
  initialGlobals: toolbar.initialGlobals,
  decorators: toolbar.decorators,
  parameters: {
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
