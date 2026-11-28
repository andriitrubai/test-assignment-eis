import { getLocale, getMessages, getTranslations } from "next-intl/server";

import { AppRootEntry } from "@/bootstrap/entries/app/app.root.entry";
import { getSiteFiles, toSiteIcons } from "@/domains/app/index.server";
import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";

import type { App } from "@/infra/types";

export const generateMetadata = async (): Promise<App.Metadata> => {
  const [t, { favicon }] = await Promise.all([getTranslations("app"), getSiteFiles()]);

  return { metadataBase: serverEnv.webPublicUrl, title: t("test"), icons: toSiteIcons(favicon) };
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
