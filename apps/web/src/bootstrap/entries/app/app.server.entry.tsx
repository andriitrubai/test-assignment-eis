import "server-only";

import { NextIntlClientProvider } from "next-intl";

import { pickMessages } from "@/infra/localization";

import { DocumentShell } from "../document.shell";

import type { Locale, Messages } from "next-intl";
import type { App } from "@/infra/types";

export type AppServerEntryProps = { locale: Locale; messages: Messages };

export const AppServerEntry: App.Entry<AppServerEntryProps> = ({ children, locale, messages }) => {
  return (
    <DocumentShell lang={locale}>
      <NextIntlClientProvider locale={locale} messages={pickMessages(messages, ["app"])}>
        {children}
      </NextIntlClientProvider>
    </DocumentShell>
  );
};
