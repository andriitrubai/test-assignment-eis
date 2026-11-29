import { serverEnv } from "@/infra/env/index.server";

import { BlockContactFormView } from "./views/block-contact-form.view";

import type { BlockContactFormData } from "./block-contact-form.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockContactForm = (data: BlockContactFormData & BlockViewProps) => {
  return <BlockContactFormView {...data} turnstileSiteKey={serverEnv.turnstileSiteKey} />;
};
