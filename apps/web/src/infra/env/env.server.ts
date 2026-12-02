import "server-only";

import { envReader } from "@/shared/lib/env";

import { ssrEnv } from "./env";

export const serverEnv = {
  get webPublicUrl(): URL {
    return envReader.url(process.env.WEB_PUBLIC_URL, "WEB_PUBLIC_URL");
  },

  get directusPublicUrl(): URL {
    return envReader.url(process.env.DIRECTUS_PUBLIC_URL, "DIRECTUS_PUBLIC_URL");
  },

  get directusUrl(): URL {
    return ssrEnv.directusUrl;
  },

  get turnstileSiteKey(): string | undefined {
    return envReader.optional(process.env.TURNSTILE_SITE_KEY);
  },

  get websiteToken(): string {
    return envReader.required(process.env.WEBSITE_TOKEN, "WEBSITE_TOKEN");
  },

  get revalidateSecret(): string {
    return envReader.required(process.env.REVALIDATE_SECRET, "REVALIDATE_SECRET");
  },
};
