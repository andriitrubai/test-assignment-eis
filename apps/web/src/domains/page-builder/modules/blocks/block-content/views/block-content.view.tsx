import { Container, Section, Typography } from "@eis/dds-ui";

import { BlockContentItemsView } from "./block-content-items.view";
import { BlockContentSidebarView } from "./block-content-sidebar.view";
import { blockContentViewStyles as styles } from "./block-content.view.styles";

import type { BlockContentData } from "../block-content.schema";

type BlockContentViewProps = BlockContentData & {
  defaultExpandedIds?: string[];
};

export const BlockContentView = ({ title, items, sidebarItems, defaultExpandedIds }: BlockContentViewProps) => {
  return (
    <Section paddingY="md" className={styles.section}>
      <Container width={{ base: "extended", lg: "default" }}>
        <div className={styles.layout}>
          <div className={styles.main}>
            <Typography.Heading component="h2" size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            <BlockContentItemsView items={items} defaultExpandedIds={defaultExpandedIds} />
          </div>
          {sidebarItems.length > 0 && <BlockContentSidebarView items={sidebarItems} />}
        </div>
      </Container>
    </Section>
  );
};
