import { getLocale } from "next-intl/server";

import { PublicRootEntry } from "@/bootstrap/entries/public/public.root.entry";
import { ContactForm, getPagePathResolver } from "@/domains/page-builder/index.server";
import { AppShell } from "@/domains/app/index.server";

import type { App } from "@/infra/types";

const Layout: App.Layout<"/[locale]"> = async ({ children }) => {
  const [locale, resolvePagePath] = await Promise.all([getLocale(), getPagePathResolver()]);

  return (
    <PublicRootEntry>
      <AppShell locale={locale} resolvePagePath={resolvePagePath} contactForm={<ContactForm />}>
        {children}
      </AppShell>
    </PublicRootEntry>
  );
};

export default Layout;
