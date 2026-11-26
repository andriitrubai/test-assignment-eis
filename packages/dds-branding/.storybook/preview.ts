import type { Preview } from "@storybook/react-vite";
import "@eis/storybook-utils/styles.css";
import "./preview.css";

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: ["Overview", "Logos"],
      },
    },
    a11y: { test: "error" },
  },
};

export default preview;
