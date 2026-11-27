import { defineBlock } from "../../../lib/define-block";

import { blockHeroWithNumbersSchema } from "./block-hero-with-numbers.schema";
import { BlockHeroWithNumbers } from "./block-hero-with-numbers";

export const blockHeroWithNumbers = defineBlock({
  key: "block-hero-with-numbers",
  schema: blockHeroWithNumbersSchema,
  View: BlockHeroWithNumbers,
});
