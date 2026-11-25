import { createElement } from "react";
import { fontVariables } from "@eis/dds-fonts/next";
import { NextIntlClientProvider } from "next-intl";
import type { Messages } from "next-intl";
import type { Preview } from "@storybook/nextjs-vite";
import "../src/assets/styles/app.css";

import app from "../src/assets/locales/et/app.json";
import landing from "../src/assets/locales/et/landing.json";

const messages: Messages = { app, landing };

const preview: Preview = {
  beforeAll: () => {
    document.documentElement.classList.add(...fontVariables);
    return () => document.documentElement.classList.remove(...fontVariables);
  },
  parameters: {
    a11y: { test: "error" },
    nextjs: { appDirectory: true },
  },
  decorators: [
    (story) => createElement(NextIntlClientProvider, { locale: "et", messages, children: createElement(story) }),
  ],
};

export default preview;
