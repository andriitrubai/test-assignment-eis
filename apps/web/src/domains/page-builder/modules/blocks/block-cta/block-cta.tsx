import { BlockCtaView } from "./views/block-cta.view";

import type { BlockCtaData } from "./block-cta.schema";

export const BlockCta = (data: BlockCtaData) => {
  return <BlockCtaView {...data} />;
};
