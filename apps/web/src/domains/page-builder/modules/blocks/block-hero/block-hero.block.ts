import { defineBlock } from "../../../lib/define-block";

import { blockHeroSchema } from "./block-hero.schema";
import { BlockHero } from "./block-hero";

export const blockHero = defineBlock({
  key: "block-hero",
  schema: blockHeroSchema,
  View: BlockHero,
});
