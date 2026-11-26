import * as z from "zod";

import { appFooterSchema } from "./app-footer/app-footer.schema";
import { appNavbarSchema } from "./app-navbar/app-navbar.schema";

export const scaffoldSchema = z.object({
  navbar: appNavbarSchema,
  footer: appFooterSchema,
});

export type ScaffoldData = z.infer<typeof scaffoldSchema>;
