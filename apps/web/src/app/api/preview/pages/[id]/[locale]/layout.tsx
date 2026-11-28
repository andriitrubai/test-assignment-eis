import { hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";

import { AppRootEntry } from "@/bootstrap/entries/app/app.root.entry";
import { PublicRootEntry } from "@/bootstrap/entries/public/public.root.entry";
import { AppShell, getSiteFiles, toSiteIcons } from "@/domains/app/index.server";
import { ContactForm, getPagePathResolver } from "@/domains/page-builder/index.server";
import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";

import type { App } from "@/infra/types";

export const generateMetadata = async (): Promise<App.Metadata> => {
  const { favicon } = await getSiteFiles();

  return {
    metadataBase: serverEnv.webPublicUrl,
    robots: { index: false, follow: false },
    icons: toSiteIcons(favicon),
  };
};

const Layout: App.Layout<"/api/preview/pages/[id]/[locale]"> = async ({ children, params }) => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const [messages, resolvePagePath] = await Promise.all([getMessages(), getPagePathResolver()]);

  return (
    <AppRootEntry locale={locale} messages={messages}>
      <PublicRootEntry>
        <AppShell locale={locale} resolvePagePath={resolvePagePath} contactForm={<ContactForm />}>
          {children}
        </AppShell>
      </PublicRootEntry>
    </AppRootEntry>
  );
};

export default Layout;
