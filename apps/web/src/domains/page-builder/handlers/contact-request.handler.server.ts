import "server-only";

import { serverEnv } from "@/infra/env/index.server";

import { contactRequestSchema } from "../modules/blocks/block-contact-form/lib/contact-request";
import { createRateLimiter } from "./rate-limiter.server";

import type { RateLimiter } from "./rate-limiter.server";

export const contactRequestUpstreamPath = "/contact";

export const contactRequestBodyLimit = 20_480;

export const contactRequestMinElapsedMs = 3_000;

export const contactRequestRateLimit = { limit: 5, windowMs: 60_000 };

const jsonHeaders = { "content-type": "application/json" };

const upstreamTimeout = 15_000;

const toErrorResponse = (status: number, message: string, headers?: HeadersInit): Response => {
  return Response.json({ errors: [{ message }] }, { status, headers });
};

const toAcceptedResponse = (): Response => {
  return Response.json({}, { status: 201 });
};

const readClientKey = (request: Request): string => {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();

  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
};

const readBody = async (request: Request, limit: number): Promise<string | null> => {
  if (Number(request.headers.get("content-length")) > limit) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";

  for (;;) {
    const { done, value } = await reader.read();

    if (done) break;

    size += value.byteLength;

    if (size > limit) {
      await reader.cancel();
      return null;
    }

    text += decoder.decode(value, { stream: true });
  }

  return text + decoder.decode();
};

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

const splitTrap = (body: unknown): { isTrapped: boolean; fields: unknown } => {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { isTrapped: false, fields: body };
  }

  const { website, elapsed_ms: elapsed, ...fields } = body as Record<string, unknown>;
  const isFilled = typeof website === "string" && website.trim() !== "";
  const isTooFast = typeof elapsed !== "number" || !Number.isFinite(elapsed) || elapsed < contactRequestMinElapsedMs;

  return { isTrapped: isFilled || isTooFast, fields };
};

export const turnstileTokenLimit = 2048;

const splitTurnstileToken = (fields: unknown): { token: string | null; fields: unknown } => {
  if (typeof fields !== "object" || fields === null || Array.isArray(fields)) {
    return { token: null, fields };
  }

  const { turnstile_token: value, ...rest } = fields as Record<string, unknown>;
  const token = typeof value === "string" ? value.trim().slice(0, turnstileTokenLimit) : "";

  return { token: token || null, fields: rest };
};

const toUpstreamHeaders = (request: Request, clientKey: string): Record<string, string> => {
  const userAgent = request.headers.get("user-agent")?.trim().slice(0, 512);

  return {
    ...jsonHeaders,
    ...(clientKey === "unknown" ? {} : { "x-forwarded-for": clientKey }),
    ...(userAgent ? { "user-agent": userAgent } : {}),
  };
};

export const createContactRequestHandler = (limiter: RateLimiter) => {
  return async (request: Request): Promise<Response> => {
    const clientKey = readClientKey(request);
    const limited = limiter(clientKey);

    if (!limited.allowed) {
      return toErrorResponse(429, "Too many contact requests", { "retry-after": String(limited.retryAfterSeconds) });
    }

    const text = await readBody(request, contactRequestBodyLimit);

    if (text === null) {
      return toErrorResponse(413, "The contact request is too large");
    }

    const { isTrapped, fields } = splitTrap(parseJson(text));

    if (isTrapped) {
      return toAcceptedResponse();
    }

    const { token, fields: requestFields } = splitTurnstileToken(fields);
    const parsed = contactRequestSchema.safeParse(requestFields);

    if (!parsed.success) {
      return toErrorResponse(400, "The contact request is invalid");
    }

    try {
      const upstream = await fetch(new URL(contactRequestUpstreamPath, serverEnv.directusUrl).href, {
        method: "POST",
        headers: toUpstreamHeaders(request, clientKey),
        body: JSON.stringify(token ? { ...parsed.data, turnstile_token: token } : parsed.data),
        cache: "no-store",
        signal: AbortSignal.timeout(upstreamTimeout),
      });

      if (upstream.ok) {
        return toAcceptedResponse();
      }

      return new Response(await upstream.text(), { status: upstream.status, headers: jsonHeaders });
    } catch {
      return toErrorResponse(502, "The contact service did not answer");
    }
  };
};

export const forwardContactRequest = createContactRequestHandler(createRateLimiter(contactRequestRateLimit));
