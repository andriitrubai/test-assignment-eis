import "server-only";

import { serverEnv } from "@/infra/env/index.server";

import { contactRequestSchema } from "../modules/blocks/block-contact-form/lib/contact-request";

export const contactRequestUpstreamPath = "/contact";

const jsonHeaders = { "content-type": "application/json" };

const upstreamTimeout = 15_000;

const toErrorResponse = (status: number, message: string): Response => {
  return Response.json({ errors: [{ message }] }, { status });
};

const readJson = async (request: Request): Promise<unknown> => {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
};

export const forwardContactRequest = async (request: Request): Promise<Response> => {
  const parsed = contactRequestSchema.safeParse(await readJson(request));

  if (!parsed.success) {
    return toErrorResponse(400, "The contact request is invalid");
  }

  try {
    const upstream = await fetch(new URL(contactRequestUpstreamPath, serverEnv.directusUrl).href, {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(upstreamTimeout),
    });

    return new Response(await upstream.text(), { status: upstream.status, headers: jsonHeaders });
  } catch {
    return toErrorResponse(502, "The contact service did not answer");
  }
};
