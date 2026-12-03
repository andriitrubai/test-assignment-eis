import type { NextFunction, Request } from "express";

import { CaptchaValidationError } from "../errors/captcha-validation-error";

const siteVerifyUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

// Published by Cloudflare. Accepts any token and does not return the widget action.
const turnstileTestingSecret = "1x0000000000000000000000000000000AA";

const turnstileSecret = (): string => process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";

const readToken = (body: unknown, field: string): string | null => {
  if (!body || typeof body !== "object") return null;

  const value = (body as Record<string, unknown>)[field];
  if (typeof value !== "string") return null;

  const token = value.trim();
  return token || null;
};

const senderAddress = (req: Request): string | null => {
  const forwarded = req.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const address = forwarded || req.ip?.trim();
  if (!address) return null;

  return address.slice(0, 64);
};

const turnstileAccepts = async (secret: string, token: string, ip: string | null, action: string): Promise<boolean> => {
  const body = new URLSearchParams({ secret, response: token });

  if (ip) body.set("remoteip", ip);

  try {
    const response = await fetch(siteVerifyUrl, { method: "POST", body });

    if (!response.ok) return false;

    const payload = (await response.json()) as { success?: boolean; action?: string };

    if (payload.success !== true) return false;
    if (secret === turnstileTestingSecret) return true;

    return payload.action === action;
  } catch {
    return false;
  }
};

type TurnstileOptions = {
  action: string;
  field?: string;
};

export const requireTurnstile = ({ action, field = "turnstile_token" }: TurnstileOptions) => {
  return async (req: Request, _res: unknown, next: NextFunction) => {
    const secret = turnstileSecret();

    if (!secret) {
      next();
      return;
    }

    const token = readToken(req.body, field);
    const accepted = token !== null && (await turnstileAccepts(secret, token, senderAddress(req), action));

    if (!accepted) {
      next(new CaptchaValidationError());
      return;
    }

    next();
  };
};
