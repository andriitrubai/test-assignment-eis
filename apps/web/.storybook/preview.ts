import { fontVariables } from "@eis/dds-fonts/next";
import type { Preview } from "@storybook/nextjs-vite";
import "../src/assets/styles/app.css";

const preview: Preview = {
  beforeAll: () => {
    document.documentElement.classList.add(...fontVariables);
    return () => document.documentElement.classList.remove(...fontVariables);
  },
  parameters: {
    a11y: { test: "error" },
    nextjs: { appDirectory: true },
  },
};

export default preview;
