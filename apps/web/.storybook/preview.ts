import { createElement } from "react";
import { ddsPreset } from "@eis/dds-core";
import { fontVariables } from "@eis/dds-fonts/next";
import { ddsThemeToolbar } from "@eis/storybook-utils";
import { NextIntlClientProvider } from "next-intl";
import type { Messages } from "next-intl";
import type { Preview, ReactRenderer } from "@storybook/nextjs-vite";
import "../src/assets/styles/app.css";
import "./preview.css";

import app from "../src/assets/locales/et/app.json";
import pageBuilder from "../src/assets/locales/et/page-builder.json";

const messages: Messages = { app, pageBuilder };

const toolbar = ddsThemeToolbar<ReactRenderer>(Object.keys(ddsPreset.themes ?? {}));

const preview: Preview = {
  globalTypes: toolbar.globalTypes,
  initialGlobals: toolbar.initialGlobals,
  beforeAll: () => {
    document.documentElement.classList.add(...fontVariables);
    return () => document.documentElement.classList.remove(...fontVariables);
  },
  parameters: {
    a11y: { test: "error" },
    nextjs: { appDirectory: true },
  },
  decorators: [
    ...toolbar.decorators,
    (story) => createElement(NextIntlClientProvider, { locale: "et", messages, children: createElement(story) }),
  ],
};

export default preview;
