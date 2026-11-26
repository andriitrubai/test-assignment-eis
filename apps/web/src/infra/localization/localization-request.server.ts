import "server-only";

import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";

import { routing } from "@/infra/routing";

import { loadMessages } from "./localization-messages";

export default getRequestConfig(async ({ locale }) => {
  const requested: unknown = locale ?? (await rootParams.locale());

  if (!hasLocale(routing.locales, requested)) {
    notFound();
  }

  return {
    locale: requested,
    messages: await loadMessages(requested),
  };
});
