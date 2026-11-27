import "server-only";

import { revalidatePath } from "next/cache";

import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";
import { isSecretEqual } from "@/shared/lib/secret/index.server";

import {
  isAllPagesRevalidation,
  isSiteRevalidationRequest,
  toPageId,
  toPageRevalidationTarget,
} from "../lib/page-revalidation";

import type {
  PageIdResolver,
  PageRevalidationCheck,
  PageRevalidationTarget,
  SiteRevalidationCheck,
} from "../models/page-revalidation.model";
import type { PagePaths } from "../models/page.model";

export const pageRevalidationSecretHeader = "x-revalidate-secret";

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

const runCheck = async (check: () => Promise<string | null>) => {
  try {
    const problem = await check();

    return problem === null ? null : toErrorResponse(422, problem);
  } catch {
    return toErrorResponse(502, "The content could not be checked, so the cache is left as it is");
  }
};

const passCheck = () => Promise.resolve(null);

const missingPage: PageIdResolver = async () => null;

const revalidatePageById = async (
  id: string,
  check: PageRevalidationCheck,
  resolvePagePaths: PageIdResolver,
): Promise<Response> => {
  let paths: PagePaths | null;

  try {
    paths = await resolvePagePaths(id);
  } catch {
    return toErrorResponse(502, "The content could not be checked, so the cache is left as it is");
  }

  if (paths === null) {
    return toErrorResponse(404, `No published page has id ${id}`);
  }

  const targets: PageRevalidationTarget[] = [];

  for (const locale of routing.locales) {
    const path = paths[locale];

    if (path === undefined) continue;

    const target = toPageRevalidationTarget({ locale, path }, routing.locales);

    if (target === null) continue;

    const failure = await runCheck(() => check(target));

    if (failure !== null) return failure;

    targets.push(target);
  }

  const resolved: PagePaths = {};

  for (const target of targets) {
    revalidatePath(target.routePath);
    resolved[target.locale] = target.path;
  }

  return Response.json({ revalidated: true, id, paths: resolved });
};

export const createPageRevalidationHandler = (
  check: PageRevalidationCheck = passCheck,
  checkSite: SiteRevalidationCheck = passCheck,
  resolvePagePaths: PageIdResolver = missingPage,
) => {
  return async (request: Request): Promise<Response> => {
    if (!isSecretEqual(request.headers.get(pageRevalidationSecretHeader), serverEnv.revalidateSecret)) {
      return toErrorResponse(401, "The revalidation secret is missing or wrong");
    }

    const body = await readJson(request);

    if (isSiteRevalidationRequest(body) || isAllPagesRevalidation(body)) {
      const siteFailure = await runCheck(checkSite);

      if (siteFailure !== null) {
        return siteFailure;
      }

      revalidatePath("/", "layout");

      return Response.json(
        isAllPagesRevalidation(body) ? { revalidated: true, all: true } : { revalidated: true, scope: "site" },
      );
    }

    const id = toPageId(body);

    if (id !== null) {
      return revalidatePageById(id, check, resolvePagePaths);
    }

    const target = toPageRevalidationTarget(body, routing.locales);

    if (target === null) {
      return toErrorResponse(
        400,
        'The body must be JSON with { "scope": "site" }, { "all": true }, a page "id", or a known "locale" and a "path" that starts with "/"',
      );
    }

    const failure = await runCheck(() => check(target));

    if (failure !== null) {
      return failure;
    }

    revalidatePath(target.routePath);

    return Response.json({ revalidated: true, locale: target.locale, path: target.path });
  };
};

export const handlePageRevalidation = createPageRevalidationHandler();
