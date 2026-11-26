import { defineHook } from "@directus/extensions";

import { registerHomePageGuard } from "./home-page";

export default defineHook((register, context) => {
  registerHomePageGuard(register, context);
});
