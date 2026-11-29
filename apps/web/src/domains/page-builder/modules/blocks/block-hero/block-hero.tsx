import { getLocale } from "next-intl/server";

import { getSearchPopular } from "../../../services/site-search.service.server";

import { BlockHeroView } from "./views/block-hero.view";

import type { BlockHeroData } from "./block-hero.schema";

export const BlockHero = async (data: BlockHeroData) => {
  const popular = data.showSearchBar ? await getSearchPopular(await getLocale()) : [];

  return <BlockHeroView {...data} popular={popular} />;
};
