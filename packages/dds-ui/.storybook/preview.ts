import type { Preview } from "@storybook/react-vite";
import "@eis/dds-fonts/fonts.css";
import "./preview.css";

const preview: Preview = {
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
