import { defineBlock } from "../../lib/define-block";

import { blockHeroSchema } from "./block-hero.schema";
import { BlockHeroView } from "./block-hero.view";

export const blockHero = defineBlock({
  key: "block-hero",
  schema: blockHeroSchema,
  View: BlockHeroView,
});
