import { createHash } from "node:crypto";
import { isIP } from "node:net";

export const previewOrigin = "preview";

export const previewTtlMs = 10 * 60 * 1000;

export const previewSessionPrefix = "pv.";

export const previewTokensCollection = "preview_tokens";

export const previewClientIpHeader = "x-preview-client-ip";

export const previewUserAgentHeader = "x-preview-user-agent";

const maxUserAgentLength = 1024;

export type ClientIdentity = {
  ip: string;
  userAgent: string;
};

export const isPreviewSessionToken = (session: string | null | undefined): session is string => {
  return typeof session === "string" && session.startsWith(previewSessionPrefix);
};

export const normalizeIp = (value: string | null | undefined): string | null => {
  const trimmed = value?.trim() ?? "";
  const address = trimmed.startsWith("::ffff:") ? trimmed.slice("::ffff:".length) : trimmed;

  return isIP(address) === 0 ? null : address;
};

export const normalizeUserAgent = (value: string | null | undefined): string => {
  return (value ?? "").trim().slice(0, maxUserAgentLength);
};

export const readPassedIdentity = (
  ip: string | null | undefined,
  userAgent: string | null | undefined,
): ClientIdentity | null => {
  const normalizedIp = normalizeIp(ip);
  const normalizedUserAgent = normalizeUserAgent(userAgent);

  if (normalizedIp === null || normalizedUserAgent === "") return null;

  return { ip: normalizedIp, userAgent: normalizedUserAgent };
};

export const hashPreviewToken = (token: string): string => {
  return createHash("sha256").update(token).digest("hex");
};
