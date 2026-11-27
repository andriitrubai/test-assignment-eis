import "server-only";

import { revalidatePath } from "next/cache";

import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";
import { isSecretEqual } from "@/shared/lib/secret/index.server";

import { isAllPagesRevalidation, toPageId, toRoutePath } from "../lib/page-revalidation";
import { getPageIndex } from "../services/pages.service.server";

import type { Locale } from "next-intl";

export const pageRevalidationSecretHeader = "x-revalidate-secret";
export const allPagesRoute = "/[locale]";

const toErrorResponse = (status: number, message: string): Response => {
  return Response.json({ revalidated: false, message }, { status });
};

const readJson = async (request: Request): Promise<unknown> => {
  try {
    return await request.json();
  } catch {
    return null;
  }
};

export const handlePageRevalidation = async (request: Request): Promise<Response> => {
  if (!isSecretEqual(request.headers.get(pageRevalidationSecretHeader), serverEnv.revalidateSecret)) {
    return toErrorResponse(401, "The revalidation secret is missing or wrong");
  }

  const body = await readJson(request);

  if (isAllPagesRevalidation(body)) {
    revalidatePath(allPagesRoute, "layout");

    return Response.json({ revalidated: true, all: true });
  }

  const id = toPageId(body);

  if (id === null) {
    return toErrorResponse(400, 'The body must be JSON with { "all": true } or a page "id"');
  }

  const page = (await getPageIndex()).pages.find((candidate) => candidate.id === id);

  if (page === undefined) {
    return toErrorResponse(404, `No published page has id ${id}`);
  }

  const paths: Partial<Record<Locale, string>> = {};

  for (const locale of routing.locales) {
    const path = page.paths[locale];

    if (path === undefined) continue;

    paths[locale] = path;
    revalidatePath(toRoutePath(locale, path));
  }

  return Response.json({ revalidated: true, id, paths });
};
