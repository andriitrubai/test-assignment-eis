import type { Locale, Messages } from "next-intl";

type CatalogLoaders<Shape> = { [Namespace in keyof Shape]: () => Promise<{ default: Shape[Namespace] }> };

const defaultCatalog = {
  app: () => import("@/assets/locales/et/app.json"),
  pageBuilder: () => import("@/assets/locales/et/page-builder.json"),
};

export type CatalogMessages = {
  [Namespace in keyof typeof defaultCatalog]: Awaited<ReturnType<(typeof defaultCatalog)[Namespace]>>["default"];
};

export type MessageNamespace = keyof CatalogMessages;

const catalogs: Record<Locale, CatalogLoaders<CatalogMessages>> = {
  et: defaultCatalog,
  en: {
    app: () => import("@/assets/locales/en/app.json"),
    pageBuilder: () => import("@/assets/locales/en/page-builder.json"),
  },
};

export const messageNamespaces = Object.keys(defaultCatalog) as MessageNamespace[];

export const loadMessages = async (locale: Locale): Promise<Messages> => {
  const loaders = catalogs[locale];
  const entries = await Promise.all(
    messageNamespaces.map(async (namespace) => [namespace, (await loaders[namespace]()).default] as const),
  );

  return Object.fromEntries(entries) as Messages;
};

export const pickMessages = <Namespace extends MessageNamespace>(
  messages: Messages,
  namespaces: readonly Namespace[],
): Pick<Messages, Namespace> => {
  return Object.fromEntries(namespaces.map((namespace) => [namespace, messages[namespace]])) as Pick<
    Messages,
    Namespace
  >;
};
