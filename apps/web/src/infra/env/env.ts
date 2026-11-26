import { envReader } from "@/shared/lib/env";

export const ssrEnv = {
  get directusUrl(): URL {
    return envReader.url(process.env.DIRECTUS_URL, "DIRECTUS_URL");
  },
};
