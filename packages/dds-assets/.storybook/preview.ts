import { ddsPreset } from "@eis/dds-core";
import { ddsThemeToolbar } from "@eis/storybook-utils";
import type { Preview, ReactRenderer } from "@storybook/react-vite";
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
        order: ["Overview", "Assets", ["Icons", "Pictograms", "Flags", "Usage"]],
      },
    },
    a11y: { test: "error" },
  },
};

export default preview;
