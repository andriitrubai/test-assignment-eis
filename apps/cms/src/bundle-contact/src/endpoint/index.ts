import { InvalidPayloadError } from "@directus/errors";
import { defineEndpoint } from "@directus/extensions-sdk";
import {
  itemsServiceFactory,
  limitRequestRate,
  requireTurnstile,
  type ContactRequestsEntity,
  type PlainFields,
} from "@eis/cms-common";

import { contactRequestSchema, contactTurnstileAction, retentionUntil } from "./contact-request";

export default defineEndpoint((router, context) => {
  router.post(
    "/",
    limitRequestRate({ limit: 5, windowMs: 60_000 }),
    requireTurnstile({ action: contactTurnstileAction }),
    async (req, res, next) => {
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
        const row: Partial<PlainFields<ContactRequestsEntity>> = {
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          company_name: parsed.data.company_name,
          message: parsed.data.message,
          consent: parsed.data.consent,
          consent_text: parsed.data.consent_text,
          retention_until: retentionUntil(),
        };
        const id = await requests.createOne(row);

        res.status(201).json({ id });
      } catch (error) {
        next(error);
      }
    },
  );
});
