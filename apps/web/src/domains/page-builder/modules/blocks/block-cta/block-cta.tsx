import { BlockCtaView } from "./views/block-cta.view";

import type { BlockCtaData } from "./block-cta.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockCta = (data: BlockCtaData & BlockViewProps) => {
  return <BlockCtaView {...data} />;
};
