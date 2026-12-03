import "server-only";

import { cookies, headers } from "next/headers";

import { previewTokenCookie, toPagePreviewAuth, toPreviewClientIp } from "../lib/page-preview-session";

import type { PagePreviewAuth } from "../lib/page-preview-session";

export const getPagePreviewAuth = async (): Promise<PagePreviewAuth | null> => {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const clientIp = toPreviewClientIp(headerStore.get("x-forwarded-for"), headerStore.get("x-real-ip"));

  return toPagePreviewAuth(cookieStore.get(previewTokenCookie)?.value, clientIp, headerStore.get("user-agent"));
};
