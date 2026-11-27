import { BlockHeroWithNumbersHeroView } from "./block-hero-with-numbers-hero.view";
import { BlockHeroWithNumbersNumbersView } from "./block-hero-with-numbers-numbers.view";

import type { BlockHeroWithNumbersData } from "../block-hero-with-numbers.schema";

export const BlockHeroWithNumbersView = ({ items, ...hero }: BlockHeroWithNumbersData) => {
  return (
    <>
      <BlockHeroWithNumbersHeroView {...hero} />
      <BlockHeroWithNumbersNumbersView items={items} />
    </>
  );
};
