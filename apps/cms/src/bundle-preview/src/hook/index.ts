import { InvalidCredentialsError } from "@directus/errors";
import { defineHook } from "@directus/extensions";

import {
  hashPreviewToken,
  isPreviewSessionToken,
  previewClientIpHeader,
  previewTokensCollection,
  previewUserAgentHeader,
  readPassedIdentity,
} from "../preview-access";
import { deleteExpiredPreviewTokens, deletePreviewToken } from "../preview-tokens";

import type { PreviewTokenRow } from "../preview-tokens";
import type { NextFunction, Request, Response } from "express";

type AccountableRequest = Request & {
  token?: string | null;
  accountability?: {
    session?: string;
  } | null;
};

const isExpired = (expires: Date | string): boolean => new Date(expires).getTime() <= Date.now();

export default defineHook(({ init, schedule }, { database }) => {
  const removeExpired = () => deleteExpiredPreviewTokens(database);

  init("middlewares.after", ({ app }) => {
    app.use(async (req: AccountableRequest, _res: Response, next: NextFunction) => {
      const session = req.accountability?.session;

      if (!isPreviewSessionToken(session)) {
        next();
        return;
      }

      const identity = readPassedIdentity(req.get(previewClientIpHeader), req.get(previewUserAgentHeader));
      const token = req.token;

      if (identity === null || !token) {
        next(new InvalidCredentialsError());
        return;
      }

      try {
        const row = (await database(previewTokensCollection)
          .where({ token_hash: hashPreviewToken(token) })
          .first()) as PreviewTokenRow | undefined;

        if (!row || isExpired(row.expires) || row.ip !== identity.ip || row.user_agent !== identity.userAgent) {
          if (row && isExpired(row.expires)) await deletePreviewToken(database, row);

          next(new InvalidCredentialsError());
          return;
        }

        next();
      } catch (error) {
        next(error);
      }
    });
  });

  schedule("* * * * *", () => {
    removeExpired().catch((error: unknown) => {
      console.error("Preview token cleanup failed", error);
    });
  });
});
