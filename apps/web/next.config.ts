import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

import { denyFraming, resolveSecurityHeaders } from "./src/infra/security/security-headers.ts";

const workspaceRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");

const withNextIntl = createNextIntlPlugin("./src/infra/localization/localization-request.server.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: workspaceRoot,
  transpilePackages: [
    "@eis/dds-assets",
    "@eis/dds-branding",
    "@eis/dds-core",
    "@eis/dds-fonts",
    "@eis/dds-ui",
    "@eis/dds-utils",
  ],
  agentRules: false,
  poweredByHeader: false,
  headers: async () => [
    {
      source: "/((?!api/preview/pages/|api/assets/).*)",
      headers: resolveSecurityHeaders(denyFraming),
    },
    {
      source: "/api/assets/:path*",
      headers: resolveSecurityHeaders(denyFraming).filter(({ key }) => key !== "Content-Security-Policy"),
    },
  ],
};

export default withNextIntl(nextConfig);
