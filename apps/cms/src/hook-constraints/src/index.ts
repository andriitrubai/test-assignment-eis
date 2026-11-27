import { defineHook } from "@directus/extensions";

import { registerHomePageGuard } from "./home-page";
import { registerWebUrl } from "./web-url";
import { registerYoutubeCover } from "./youtube-cover";

export default defineHook((register, context) => {
  registerHomePageGuard(register, context);
  registerWebUrl(register);
  registerYoutubeCover(register, context);
});
