import "server-only";

import { revalidatePath } from "next/cache";

import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";
import { isSecretEqual } from "@/shared/lib/secret/index.server";

import { toPageRevalidationTarget } from "../lib/page-revalidation";

import type { PageRevalidationCheck } from "../models/page-revalidation.model";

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

const runCheck = async (check: PageRevalidationCheck, target: Parameters<PageRevalidationCheck>[0]) => {
  try {
    const problem = await check(target);

    return problem === null ? null : toErrorResponse(422, problem);
  } catch {
    return toErrorResponse(502, "The page could not be checked, so its cache is left as it is");
  }
};

const passCheck: PageRevalidationCheck = () => Promise.resolve(null);

export const createPageRevalidationHandler = (check: PageRevalidationCheck = passCheck) => {
  return async (request: Request): Promise<Response> => {
    if (!isSecretEqual(request.headers.get(pageRevalidationSecretHeader), serverEnv.revalidateSecret)) {
      return toErrorResponse(401, "The revalidation secret is missing or wrong");
    }

    const target = toPageRevalidationTarget(await readJson(request), routing.locales);

    if (target === null) {
      return toErrorResponse(400, 'The body must be JSON with a known "locale" and a "path" that starts with "/"');
    }

    const failure = await runCheck(check, target);

    if (failure !== null) {
      return failure;
    }

    revalidatePath(target.routePath);

    return Response.json({ revalidated: true, locale: target.locale, path: target.path });
  };
};

export const handlePageRevalidation = createPageRevalidationHandler();
