import * as z from "zod";

import { appFooterSchema } from "../modules/app-footer/index";
import { appNavbarSchema } from "../modules/app-navbar/index";

export const appSettingsSchema = z.object({
  navbar: appNavbarSchema,
  footer: appFooterSchema,
});

export type AppSettingsData = z.infer<typeof appSettingsSchema>;
