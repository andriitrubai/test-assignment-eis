import { findPageBlocksProblem } from "@/domains/blocks/index.server";
import { createPageRevalidationHandler, findPageByPath, getPagePathResolver } from "@/domains/pages/index.server";
import { findScaffoldProblem } from "@/domains/scaffold/index.server";
import { routing } from "@/infra/routing";

import type { Locale } from "next-intl";

const findScaffoldProblems = async (locales: readonly Locale[]): Promise<string | null> => {
  const resolvePagePath = await getPagePathResolver();
  const problems = await Promise.all(locales.map((locale) => findScaffoldProblem(locale, resolvePagePath)));

  return problems.find((problem) => problem !== null) ?? null;
};

export const POST = createPageRevalidationHandler(
  async ({ locale, path }) => {
    const scaffoldProblem = await findScaffoldProblems([locale]);

    if (scaffoldProblem !== null) {
      return scaffoldProblem;
    }

    const page = await findPageByPath(locale, path);

    return page === null ? null : findPageBlocksProblem(page.id, locale, await getPagePathResolver());
  },
  () => findScaffoldProblems(routing.locales),
);
