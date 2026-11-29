import { InvalidPayloadError } from "@directus/errors";
import type { NextFunction, Request } from "express";

const defaultReason = "The request body is too large";

type LimitRequestBodyOptions = {
  paths?: readonly string[];
  reason?: string;
};

const requestPath = (req: Request): string => {
  const value = (req.path ?? req.url ?? "").split("?")[0] ?? "";
  if (value.length > 1 && value.endsWith("/")) return value.slice(0, -1);

  return value;
};

const matchesPath = (path: string, paths: readonly string[]): boolean => {
  return paths.some((candidate) => {
    const normalized = candidate.length > 1 && candidate.endsWith("/") ? candidate.slice(0, -1) : candidate;
    return path === normalized || path.startsWith(`${normalized}/`);
  });
};

export const requestBodyIsTooLarge = (declaredLength: string | undefined, body: unknown, maxBytes: number): boolean => {
  const declared = Number(declaredLength);

  if (Number.isFinite(declared) && declared > maxBytes) return true;

  return Buffer.byteLength(JSON.stringify(body ?? null)) > maxBytes;
};

export const limitRequestBody = (maxBytes: number, options: LimitRequestBodyOptions = {}) => {
  const reason = options.reason ?? defaultReason;

  return (req: Request, _res: unknown, next: NextFunction) => {
    if (options.paths && !matchesPath(requestPath(req), options.paths)) {
      next();
      return;
    }

    if (requestBodyIsTooLarge(req.get("content-length"), req.body, maxBytes)) {
      next(new InvalidPayloadError({ reason }));
      return;
    }

    next();
  };
};
