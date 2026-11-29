import { serverEnv } from "@/infra/env/index.server";

import { BlockContactFormView } from "./views/block-contact-form.view";

import type { BlockContactFormData } from "./block-contact-form.schema";

export const BlockContactForm = (data: BlockContactFormData) => {
  return <BlockContactFormView {...data} turnstileSiteKey={serverEnv.turnstileSiteKey} />;
};
