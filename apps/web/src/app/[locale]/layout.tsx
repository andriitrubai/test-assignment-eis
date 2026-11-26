import { getLocale, getMessages, getTranslations } from "next-intl/server";

import { AppRootEntry } from "@/bootstrap/entries/app/app.root.entry";
import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";

import type { App } from "@/infra/types";

export const generateMetadata = async (): Promise<App.Metadata> => {
  const t = await getTranslations("app");

  return { metadataBase: serverEnv.webPublicUrl, title: t("test") };
};

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

const Layout: App.Layout<"/[locale]"> = async ({ children }) => {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);

  return (
    <AppRootEntry locale={locale} messages={messages}>
      {children}
    </AppRootEntry>
  );
};

export default Layout;
