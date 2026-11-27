import { InvalidPayloadError } from "@directus/errors";
import { defineEndpoint } from "@directus/extensions-sdk";
import { itemsServiceFactory, type ContactRequestsEntity, type PlainFields } from "@eis/cms-common";

import { contactRequestSchema } from "./contact-request";

export default defineEndpoint((router, context) => {
  router.post("/", async (req, res, next) => {
    const parsed = contactRequestSchema.safeParse(req.body);

    if (!parsed.success) {
      const reason = parsed.error.issues
        .map((issue) => {
          const field = issue.path.join(".");
          return field ? `${field}: ${issue.message}` : issue.message;
        })
        .join("; ");

      return next(new InvalidPayloadError({ reason }));
    }

    try {
      const [requests] = await itemsServiceFactory(["contact_requests"], context);
      const row: Partial<PlainFields<ContactRequestsEntity>> = parsed.data;
      const id = await requests.createOne(row);

      res.status(201).json({ id });
    } catch (error) {
      next(error);
    }
  });
});
