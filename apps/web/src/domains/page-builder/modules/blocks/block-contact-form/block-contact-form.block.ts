import { defineBlock } from "../../../lib/define-block";

import { blockContactFormSchema } from "./block-contact-form.schema";
import { BlockContactForm } from "./block-contact-form";

export const blockContactForm = defineBlock({
  key: "block-contact-form",
  schema: blockContactFormSchema,
  View: BlockContactForm,
});
