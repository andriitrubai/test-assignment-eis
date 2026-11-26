import "server-only";

import { cache } from "react";

import { findScaffoldError, parseScaffold } from "../lib/parse-scaffold";
import { scaffoldRepository } from "../repositories/directus-scaffold.repository.server";

import type { PagePathResolver } from "@/infra/content";
import type { ScaffoldData } from "../scaffold.schema";
import type { Locale } from "next-intl";

export const getScaffold = cache(async (locale: Locale, resolvePagePath: PagePathResolver): Promise<ScaffoldData> => {
  return parseScaffold(await scaffoldRepository.findScaffold(locale, resolvePagePath), locale);
});

export const findScaffoldProblem = async (
  locale: Locale,
  resolvePagePath: PagePathResolver,
): Promise<string | null> => {
  const data = await scaffoldRepository.findScaffold(locale, resolvePagePath);

  return findScaffoldError(data, locale)?.message ?? null;
};
