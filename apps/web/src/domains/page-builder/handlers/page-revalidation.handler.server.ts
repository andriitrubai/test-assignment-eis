import "server-only";

import { revalidatePath } from "next/cache";

import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";
import { isSecretEqual } from "@/shared/lib/secret/index.server";

import { isSiteRevalidationRequest, toPageRevalidationTarget } from "../lib/page-revalidation";

import type { PageRevalidationCheck, SiteRevalidationCheck } from "../models/page-revalidation.model";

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

export const createPageRevalidationHandler = (
  check: PageRevalidationCheck = passCheck,
  checkSite: SiteRevalidationCheck = passCheck,
) => {
  return async (request: Request): Promise<Response> => {
    if (!isSecretEqual(request.headers.get(pageRevalidationSecretHeader), serverEnv.revalidateSecret)) {
      return toErrorResponse(401, "The revalidation secret is missing or wrong");
    }

    const body = await readJson(request);

    if (isSiteRevalidationRequest(body)) {
      const siteFailure = await runCheck(checkSite);

      if (siteFailure !== null) {
        return siteFailure;
      }

      revalidatePath("/", "layout");

      return Response.json({ revalidated: true, scope: "site" });
    }

    const target = toPageRevalidationTarget(body, routing.locales);

    if (target === null) {
      return toErrorResponse(
        400,
        'The body must be JSON with "scope": "site", or with a known "locale" and a "path" that starts with "/"',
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
