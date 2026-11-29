import { defineHook } from "@directus/extensions";
import { limitRequestBody } from "@eis/cms-common";

import { deleteExpiredContactRequests } from "./delete-expired-requests";

const contactRequestMaxBytes = 32 * 1024;

export default defineHook(({ init, schedule }, context) => {
  init("app.before", ({ app }) => {
    app.use(limitRequestBody(contactRequestMaxBytes, { paths: ["/contact"] }));
  });

  schedule("0 * * * *", () => deleteExpiredContactRequests(context));
});
