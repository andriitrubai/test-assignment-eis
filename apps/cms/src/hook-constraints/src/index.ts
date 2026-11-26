import { defineHook } from "@directus/extensions";

import { registerHomePageGuard } from "./home-page";
import { registerYoutubeCover } from "./youtube-cover";

export default defineHook((register, context) => {
  registerHomePageGuard(register, context);
  registerYoutubeCover(register, context);
});
