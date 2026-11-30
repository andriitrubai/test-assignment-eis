import "server-only";

import "@/infra/validation";

import { NextIntlClientProvider } from "next-intl";

import { cx } from "@eis/dds-core/css";
import { fontVariables } from "@eis/dds-fonts/next";

import { pickMessages } from "@/infra/localization";

import { DocumentShell } from "../document.shell";

import type { Locale, Messages } from "next-intl";
import type { App } from "@/infra/types";

export type AppServerEntryProps = { locale: Locale; messages: Messages };

export const AppServerEntry: App.Entry<AppServerEntryProps> = ({ children, locale, messages }) => {
  return (
    <DocumentShell lang={locale} className={cx(...fontVariables)}>
      <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ["app", "pageBuilder"])}>
        {children}
      </NextIntlClientProvider>
    </DocumentShell>
  );
};
