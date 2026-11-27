import type { ReactNode } from "react";
import { Grid } from "@eis/dds-ui";

import type { BlockCardsGrid2Data } from "../block-cards-grid2.schema";

type BlockCardsGrid2GridViewProps = {
  columnsCount: BlockCardsGrid2Data["columnsCount"];
  children: ReactNode;
};

export const BlockCardsGrid2GridView = ({ columnsCount, children }: BlockCardsGrid2GridViewProps) => {
  switch (columnsCount) {
    case 2:
      return (
        <Grid.Root columns={{ xs: "2" }} gap="xs">
          {children}
        </Grid.Root>
      );
    case 3:
      return (
        <Grid.Root columns={{ xs: "2", lg: "3" }} gap="xs">
          {children}
        </Grid.Root>
      );
    case 4:
      return (
        <Grid.Root columns={{ xs: "2", lg: "4" }} gap="xs">
          {children}
        </Grid.Root>
      );
  }
};
