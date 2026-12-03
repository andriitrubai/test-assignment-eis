import "server-only";

import { serverEnv } from "@/infra/env/index.server";
import { createGraphqlAllowList } from "@/infra/graphql/index.server";

import { toWebsiteAuthHeaders } from "./directus-auth.server";
import { toDirectusGraphqlUrl } from "./directus-endpoints";
import * as generated from "./generated/graphql";

const jsonHeaders = { "content-type": "application/json" };

const allowList = createGraphqlAllowList(Object.values(generated));

const upstreamTimeout = 15_000;

export const maxGraphqlBodyBytes = 64 * 1024;

const toErrorResponse = (status: number, message: string): Response => {
  return Response.json({ errors: [{ message }] }, { status });
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const toForwardedBody = (text: string): string | Response => {
  let payload: unknown;

  try {
    payload = JSON.parse(text);
  } catch {
    return toErrorResponse(400, "The request body is not valid JSON");
  }

  if (!isRecord(payload) || typeof payload["query"] !== "string") {
    return toErrorResponse(400, "The request body must contain a query");
  }

  if (!allowList.isAllowed(payload["query"])) {
    return toErrorResponse(403, "The operation is not allowed");
  }

  const { query, operationName, variables } = payload;

  return JSON.stringify({ query, operationName, variables });
};

export const proxyDirectusGraphql = async (request: Request): Promise<Response> => {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);

  if (declaredLength > maxGraphqlBodyBytes) {
    return toErrorResponse(413, "The request body is too large");
  }

  const text = await request.text();

  if (text === "") {
    return toErrorResponse(400, "The request body is empty");
  }

  if (new TextEncoder().encode(text).length > maxGraphqlBodyBytes) {
    return toErrorResponse(413, "The request body is too large");
  }

  const body = toForwardedBody(text);

  if (body instanceof Response) {
    return body;
  }

  try {
    const upstream = await fetch(toDirectusGraphqlUrl(serverEnv.directusUrl), {
      method: "POST",
      headers: { ...jsonHeaders, ...toWebsiteAuthHeaders() },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(upstreamTimeout),
    });

    return new Response(await upstream.text(), { status: upstream.status, headers: jsonHeaders });
  } catch {
    return toErrorResponse(502, "The CMS did not answer");
  }
};
