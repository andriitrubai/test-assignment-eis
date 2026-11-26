import { findPageBlocksProblem } from "@/domains/blocks/index.server";
import { createPageRevalidationHandler, findPageByPath, getPagePathResolver } from "@/domains/pages/index.server";

export const POST = createPageRevalidationHandler(async ({ locale, path }) => {
  const page = await findPageByPath(locale, path);

  return page === null ? null : findPageBlocksProblem(page.id, locale, await getPagePathResolver());
});
