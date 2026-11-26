import "server-only";

import { serverEnv } from "@/infra/env/index.server";

import { toDirectusGraphqlUrl } from "./directus-endpoints";

const jsonHeaders = { "content-type": "application/json" };

const upstreamTimeout = 15_000;

const toErrorResponse = (status: number, message: string): Response => {
  return Response.json({ errors: [{ message }] }, { status });
};

export const proxyDirectusGraphql = async (request: Request): Promise<Response> => {
  const body = await request.text();

  if (body === "") {
    return toErrorResponse(400, "The request body is empty");
  }

  try {
    const upstream = await fetch(toDirectusGraphqlUrl(serverEnv.directusUrl), {
      method: "POST",
      headers: jsonHeaders,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(upstreamTimeout),
    });

    return new Response(await upstream.text(), { status: upstream.status, headers: jsonHeaders });
  } catch {
    return toErrorResponse(502, "The CMS did not answer");
  }
};
