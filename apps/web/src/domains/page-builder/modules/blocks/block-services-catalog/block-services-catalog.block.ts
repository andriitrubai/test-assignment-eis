import { defineBlock } from "../../../lib/define-block";

import { blockServicesCatalogSchema } from "./block-services-catalog.schema";
import { BlockServicesCatalog } from "./block-services-catalog";

export const blockServicesCatalog = defineBlock({
  key: "block-services-catalog",
  schema: blockServicesCatalogSchema,
  View: BlockServicesCatalog,
});
