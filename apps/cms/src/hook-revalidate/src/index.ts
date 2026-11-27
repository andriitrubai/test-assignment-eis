import { defineHook } from "@directus/extensions";

import { registerRevalidation } from "./revalidate";

export default defineHook((register, context) => {
  registerRevalidation(register, context);
});
