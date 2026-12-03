import { NextResponse } from "next/server";

import { isPagePreviewRedirect, toPagePreviewRenderPath } from "@/domains/page-builder/lib/page-preview-path";
import { isPreviewToken, previewTokenCookie } from "@/domains/page-builder/lib/page-preview-session";
import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing/routing.config";
import { routingProxy } from "@/infra/routing/routing-proxy";
import { resolveSecurityHeaders } from "@/infra/security";

import type { NextRequest } from "next/server";

const withPreviewHeaders = <Response extends NextResponse>(response: Response): Response => {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");

  for (const { key, value } of resolveSecurityHeaders(["'self'", serverEnv.directusPublicUrl.origin])) {
    response.headers.set(key, value);
  }

  return response;
};

const rejectPagePreview = (): NextResponse => {
  return withPreviewHeaders(
    new NextResponse("Open the preview from the CMS. A preview link is valid for 10 minutes.", {
      status: 401,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    }),
  );
};

const rewritePagePreview = (request: NextRequest, renderPath: string): NextResponse => {
  const hasPreviewToken = isPreviewToken(request.cookies.get(previewTokenCookie)?.value);

  if (!hasPreviewToken && !isPagePreviewRedirect(request.nextUrl.searchParams)) {
    return rejectPagePreview();
  }

  const url = request.nextUrl.clone();
  url.pathname = renderPath;

  return withPreviewHeaders(NextResponse.rewrite(url, { status: 404 }));
};

const isPageRead = (request: NextRequest): boolean => {
  return request.method === "GET" || request.method === "HEAD";
};

const proxy = (request: NextRequest) => {
  const { pathname, searchParams } = request.nextUrl;
  const renderPath = toPagePreviewRenderPath(pathname, searchParams, routing.locales, routing.defaultLocale);

  if (renderPath === null) {
    return routingProxy(request);
  }

  return isPageRead(request) ? rewritePagePreview(request, renderPath) : NextResponse.next();
};

export default proxy;

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)", "/api/preview/pages/:id", "/api/preview/pages/:id/:locale"],
};
