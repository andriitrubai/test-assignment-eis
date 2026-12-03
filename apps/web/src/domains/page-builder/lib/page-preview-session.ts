export const previewTokenCookie = "eis-preview-token";

export const previewCookiePath = "/api/preview";

export const previewTtlMs = 10 * 60 * 1000;

const previewClockSkewMs = 60 * 1000;

const maxPreviewTokenLength = 4096;

const jwtPattern = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

const isoDatePattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;

export type PreviewSession = {
  token: string;
  expiresAt: Date;
};

export const isPreviewToken = (value: string | null | undefined): value is string => {
  return typeof value === "string" && value.length <= maxPreviewTokenLength && jwtPattern.test(value);
};

const toExpiry = (value: string | null, now: number): Date | null => {
  if (value === null || !isoDatePattern.test(value)) {
    return null;
  }

  const expiresAt = new Date(value);
  const time = expiresAt.getTime();

  if (Number.isNaN(time) || time <= now || time > now + previewTtlMs + previewClockSkewMs) {
    return null;
  }

  return expiresAt;
};

export const toPreviewSession = (fields: URLSearchParams, now: number): PreviewSession | null => {
  const token = fields.get("token");
  const expiresAt = toExpiry(fields.get("expiresAt"), now);

  if (!isPreviewToken(token) || expiresAt === null) {
    return null;
  }

  return { token, expiresAt };
};

export const toPreviewCookie = (session: PreviewSession, secure: boolean): string => {
  const attributes = [
    `${previewTokenCookie}=${session.token}`,
    `Path=${previewCookiePath}`,
    `Expires=${session.expiresAt.toUTCString()}`,
    "HttpOnly",
    ...(secure ? ["Secure", "SameSite=None", "Partitioned"] : ["SameSite=Lax"]),
  ];

  return attributes.join("; ");
};

export type PagePreviewAuth = {
  token: string;
  clientIp: string;
  userAgent: string;
};

export class PagePreviewExpiredError extends Error {
  constructor() {
    super("The preview token is expired or does not match this browser");
    this.name = "PagePreviewExpiredError";
  }
}

export const toPreviewClientIp = (forwardedFor: string | null, realIp: string | null): string | null => {
  const first = forwardedFor?.split(",")[0]?.trim();

  return first || realIp?.trim() || null;
};

export const toPagePreviewAuth = (
  token: string | undefined,
  clientIp: string | null,
  userAgent: string | null,
): PagePreviewAuth | null => {
  const trimmedUserAgent = userAgent?.trim();

  if (!isPreviewToken(token) || clientIp === null || !trimmedUserAgent) {
    return null;
  }

  return { token, clientIp, userAgent: trimmedUserAgent };
};
