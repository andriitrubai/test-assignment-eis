import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { SiteLocale } from "./sitemap";

type Namespace = "app" | "page-builder";

const localesDirectory = join(import.meta.dirname, "../../../web/src/assets/locales");

const readMessages = (locale: SiteLocale, namespace: Namespace): unknown =>
  JSON.parse(readFileSync(join(localesDirectory, locale, `${namespace}.json`), "utf8"));

export const message = (locale: SiteLocale, namespace: Namespace, key: string): string => {
  const value = key
    .split(".")
    .reduce<unknown>(
      (node, part) => (typeof node === "object" && node !== null ? (node as Record<string, unknown>)[part] : undefined),
      readMessages(locale, namespace),
    );

  if (typeof value !== "string") {
    throw new Error(`message ${locale}/${namespace}/${key} is missing`);
  }

  return value;
};

export const leadingNumber = (text: string): number => Number(/\d+/.exec(text)?.[0] ?? Number.NaN);
