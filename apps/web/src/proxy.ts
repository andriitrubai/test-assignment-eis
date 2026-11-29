import { NextResponse } from "next/server";

import { toPagePreviewRenderPath } from "@/domains/page-builder/lib/page-preview-path";
import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing/routing.config";
import { routingProxy } from "@/infra/routing/routing-proxy";
import { resolveSecurityHeaders } from "@/infra/security";

import type { NextRequest } from "next/server";

const rewritePagePreview = (request: NextRequest, renderPath: string): NextResponse => {
  const url = request.nextUrl.clone();
  url.pathname = renderPath;

  const response = NextResponse.rewrite(url, { status: 404 });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");

  for (const { key, value } of resolveSecurityHeaders(["'self'", serverEnv.directusPublicUrl.origin])) {
    response.headers.set(key, value);
  }

  return response;
};

const proxy = (request: NextRequest) => {
  const { pathname, searchParams } = request.nextUrl;
  const renderPath = toPagePreviewRenderPath(pathname, searchParams, routing.locales, routing.defaultLocale);

  return renderPath === null ? routingProxy(request) : rewritePagePreview(request, renderPath);
};

export default proxy;

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)", "/api/preview/pages/:id", "/api/preview/pages/:id/:locale"],
};
