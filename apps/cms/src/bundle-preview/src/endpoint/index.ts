import {
  ForbiddenError,
  InvalidCredentialsError,
  InvalidPayloadError,
  ServiceUnavailableError,
} from "@directus/errors";
import { defineEndpoint } from "@directus/extensions-sdk";

import { previewClientIpHeader, previewUserAgentHeader, readPassedIdentity } from "../preview-access";
import { isPreviewPageId, toFrontendPreviewUrl, toFrontendRedirectUrl, toPreviewPostDocument } from "../preview-post";
import { createPreviewToken } from "../preview-tokens";

import type { ClientIdentity } from "../preview-access";
import type { Request } from "express";

type AccountableRequest = Request & {
  accountability?: {
    user: string | null;
    app: boolean;
    ip: string | null;
  } | null;
};

const directusSecret = (): string | null => process.env.SECRET?.trim() || null;

const activeUser = async (
  database: Parameters<typeof createPreviewToken>[0],
  userId: string,
): Promise<{ id: string; role: string | null } | null> => {
  const user = await database("directus_users").where({ id: userId, status: "active" }).first("id", "role");

  return user ?? null;
};

const requireEditor = (request: AccountableRequest): string | null => {
  const userId = request.accountability?.user;

  return userId && request.accountability?.app === true ? userId : null;
};

export default defineEndpoint((router, { database }) => {
  router.post("/", async (req, res, next) => {
    const request = req as AccountableRequest;
    const userId = requireEditor(request);

    if (!userId) {
      next(new InvalidCredentialsError());
      return;
    }

    const secret = directusSecret();

    if (!secret) {
      next(new ServiceUnavailableError({ service: "preview", reason: "SECRET is not set" }));
      return;
    }

    const identity = readPassedIdentity(request.get(previewClientIpHeader), request.get(previewUserAgentHeader));

    if (identity === null) {
      next(new InvalidPayloadError({ reason: "The preview token needs a client IP and a user agent" }));
      return;
    }

    try {
      const user = await activeUser(database, userId);

      if (!user) {
        next(new ForbiddenError());
        return;
      }

      res.status(201).json(await createPreviewToken(database, user, identity, secret));
    } catch (error) {
      next(error);
    }
  });

  router.get("/pages/:id", async (req, res, next) => {
    const request = req as AccountableRequest;
    const userId = requireEditor(request);
    const pageId = request.params["id"] ?? "";

    if (!userId) {
      next(new InvalidCredentialsError());
      return;
    }

    if (!isPreviewPageId(pageId)) {
      next(new InvalidPayloadError({ reason: "The page id is not valid" }));
      return;
    }

    if (request.query["redirect"] === "1") {
      const location = toFrontendRedirectUrl(process.env.WEB_PUBLIC_URL ?? "", pageId);

      if (!location) {
        next(new ServiceUnavailableError({ service: "preview", reason: "WEB_PUBLIC_URL is not set" }));
        return;
      }

      res.status(302).set("Cache-Control", "no-store").redirect(location);
      return;
    }

    const identity: ClientIdentity | null = readPassedIdentity(
      request.accountability?.ip ?? request.ip,
      request.get("user-agent"),
    );

    if (identity === null) {
      next(new InvalidPayloadError({ reason: "The preview token needs a client IP and a user agent" }));
      return;
    }

    const action = toFrontendPreviewUrl(process.env.WEB_PUBLIC_URL ?? "", pageId);
    const secret = directusSecret();

    if (!action) {
      next(new ServiceUnavailableError({ service: "preview", reason: "WEB_PUBLIC_URL is not set" }));
      return;
    }

    if (!secret) {
      next(new ServiceUnavailableError({ service: "preview", reason: "SECRET is not set" }));
      return;
    }

    try {
      const user = await activeUser(database, userId);
      const page = user ? await database("pages").where({ id: pageId }).first("id") : null;

      if (!user) {
        next(new ForbiddenError());
        return;
      }

      if (!page) {
        res.status(404).type("text/plain").send("Page not found");
        return;
      }

      const issued = await createPreviewToken(database, user, identity, secret);

      res
        .status(200)
        .set("Cache-Control", "no-store")
        .set("Content-Security-Policy", "default-src 'none'; script-src 'unsafe-inline'; form-action *")
        .type("html")
        .send(
          toPreviewPostDocument(action, {
            token: issued.token,
            expiresAt: issued.expiresAt,
          }),
        );
    } catch (error) {
      next(error);
    }
  });
});
