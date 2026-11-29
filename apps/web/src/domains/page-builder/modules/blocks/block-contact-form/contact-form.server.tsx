import "server-only";

import { serverEnv } from "@/infra/env/index.server";

import { BlockContactFormFormView } from "./views/block-contact-form-form.view";

export const ContactForm = () => {
  return <BlockContactFormFormView turnstileSiteKey={serverEnv.turnstileSiteKey} />;
};
