import { defineBlock } from "../../../lib/define-block";

import { blockHeroServiceSchema } from "./block-hero-service.schema";
import { BlockHeroService } from "./block-hero-service";

export const blockHeroService = defineBlock({
  key: "block-hero-service",
  schema: blockHeroServiceSchema,
  View: BlockHeroService,
});
