import { defineBlock } from "../../../lib/define-block";

import { blockCtaSchema } from "./block-cta.schema";
import { BlockCta } from "./block-cta";

export const blockCta = defineBlock({
  key: "block-cta",
  schema: blockCtaSchema,
  View: BlockCta,
});
