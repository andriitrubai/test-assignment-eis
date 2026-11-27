import {
  createPageRevalidationHandler,
  findPageProblem,
  getPagePathResolver,
} from "@/domains/page-builder/index.server";
import { findAppSettingsProblem } from "@/domains/app/index.server";
import { routing } from "@/infra/routing";

import type { Locale } from "next-intl";

const findAppSettingsProblems = async (locales: readonly Locale[]): Promise<string | null> => {
  const resolvePagePath = await getPagePathResolver();
  const problems = await Promise.all(locales.map((locale) => findAppSettingsProblem(locale, resolvePagePath)));

  return problems.find((problem) => problem !== null) ?? null;
};

export const POST = createPageRevalidationHandler(
  async ({ locale, path }) => (await findAppSettingsProblems([locale])) ?? findPageProblem(locale, path),
  () => findAppSettingsProblems(routing.locales),
);
