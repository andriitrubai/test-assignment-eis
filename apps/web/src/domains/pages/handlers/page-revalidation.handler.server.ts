import "server-only";

import { revalidatePath } from "next/cache";

import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";
import { isSecretEqual } from "@/shared/lib/secret/index.server";

import { toPageRevalidationTarget } from "../lib/page-revalidation";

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

export const handlePageRevalidation = async (request: Request): Promise<Response> => {
  if (!isSecretEqual(request.headers.get(pageRevalidationSecretHeader), serverEnv.revalidateSecret)) {
    return toErrorResponse(401, "The revalidation secret is missing or wrong");
  }

  const target = toPageRevalidationTarget(await readJson(request), routing.locales);

  if (target === null) {
    return toErrorResponse(400, 'The body must be JSON with a known "locale" and a "path" that starts with "/"');
  }

  revalidatePath(target.routePath);

  return Response.json({ revalidated: true, locale: target.locale, path: target.path });
};
