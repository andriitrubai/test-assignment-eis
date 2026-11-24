import type { Preview } from "@storybook/nextjs-vite";
import "../src/assets/styles/app.css";

const preview: Preview = {
  parameters: {
    a11y: { test: "error" },
    nextjs: { appDirectory: true },
  },
};

export default preview;
