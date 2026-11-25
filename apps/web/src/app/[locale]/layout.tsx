import { getLocale, getMessages, getTranslations } from "next-intl/server";

import { AppRootEntry } from "@/bootstrap/entries/app/app.root.entry";
import { routing } from "@/infra/routing";

import type { App } from "@/infra/types";

export const generateMetadata = async (): Promise<App.Metadata> => {
  const t = await getTranslations("app");

  return { metadataBase: new URL(process.env.WEB_PUBLIC_URL ?? "http://localhost:3000"), title: t("test") };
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
