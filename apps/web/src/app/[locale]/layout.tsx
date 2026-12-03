import { getLocale, getMessages } from "next-intl/server";

import { AppRootEntry } from "@/bootstrap/entries/app/app.root.entry";
import { getSiteFiles, getSiteSeo, toSiteIcons, toTitleTemplate } from "@/domains/app/index.server";
import { defaultSiteName } from "@/domains/page-builder/index.server";
import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";

import type { App } from "@/infra/types";

export const generateMetadata = async (): Promise<App.Metadata> => {
  const locale = await getLocale();
  const [siteSeo, { favicon }] = await Promise.all([getSiteSeo(locale), getSiteFiles()]);

  return {
    metadataBase: serverEnv.webPublicUrl,
    title: { default: siteSeo.title ?? defaultSiteName, template: toTitleTemplate(siteSeo.titleSuffix) },
    description: siteSeo.description ?? undefined,
    icons: toSiteIcons(favicon),
  };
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
