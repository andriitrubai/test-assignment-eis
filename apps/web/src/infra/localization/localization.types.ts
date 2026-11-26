import type { routing } from "@/infra/routing";

import type { CatalogMessages } from "./localization-messages";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: CatalogMessages;
  }
}
