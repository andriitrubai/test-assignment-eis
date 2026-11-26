import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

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
};

export default withNextIntl(nextConfig);
