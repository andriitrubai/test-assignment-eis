import { randomBytes } from "node:crypto";
import jwt from "jsonwebtoken";

import {
  hashPreviewToken,
  previewOrigin,
  previewSessionPrefix,
  previewTokensCollection,
  previewTtlMs,
} from "./preview-access";

import type { ClientIdentity } from "./preview-access";
import type { Knex } from "knex";

export type PreviewTokenRow = {
  id: number;
  token_hash: string;
  session_token: string;
  ip: string;
  user_agent: string;
  expires: Date | string;
  user: string | null;
};

const sessionGraceMs = 30_000;

const previewSessionToken = (): string => {
  return `${previewSessionPrefix}${randomBytes(45).toString("base64url")}`;
};

export const createPreviewToken = async (
  database: Knex,
  user: { id: string; role: string | null },
  identity: ClientIdentity,
  secret: string,
): Promise<{ token: string; expiresAt: string }> => {
  const sessionToken = previewSessionToken();
  const expiresAt = new Date(Date.now() + previewTtlMs);
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      app_access: true,
      admin_access: false,
      session: sessionToken,
    },
    secret,
    { expiresIn: previewTtlMs / 1000, issuer: "directus" },
  );

  await deleteExpiredPreviewTokens(database);
  await database("directus_sessions").insert({
    token: sessionToken,
    user: user.id,
    expires: new Date(expiresAt.getTime() + sessionGraceMs),
    ip: null,
    user_agent: null,
    origin: previewOrigin,
  });
  await database(previewTokensCollection).insert({
    token_hash: hashPreviewToken(token),
    session_token: sessionToken,
    ip: identity.ip,
    user_agent: identity.userAgent,
    expires: expiresAt,
    user: user.id,
  });

  return { token, expiresAt: expiresAt.toISOString() };
};

export const deleteExpiredPreviewTokens = async (database: Knex): Promise<void> => {
  const expired = (await database(previewTokensCollection)
    .where("expires", "<", new Date())
    .select("session_token")) as Array<Pick<PreviewTokenRow, "session_token">>;
  const sessionTokens = expired.map((row) => row.session_token);

  if (sessionTokens.length > 0) {
    await database("directus_sessions").whereIn("token", sessionTokens).delete();
  }

  await database(previewTokensCollection).where("expires", "<", new Date()).delete();
};

export const deletePreviewToken = async (database: Knex, row: Pick<PreviewTokenRow, "id" | "session_token">) => {
  await database("directus_sessions").where({ token: row.session_token }).delete();
  await database(previewTokensCollection).where({ id: row.id }).delete();
};
