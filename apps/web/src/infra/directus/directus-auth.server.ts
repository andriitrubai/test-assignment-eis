import "server-only";

import { serverEnv } from "@/infra/env/index.server";
import { toBearerHeaders } from "@/shared/lib/http";

export const toWebsiteAuthHeaders = (): Record<string, string> => {
  return toBearerHeaders(serverEnv.websiteToken);
};
