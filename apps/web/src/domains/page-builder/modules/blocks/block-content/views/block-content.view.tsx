import { Container, Section, Typography } from "@eis/dds-ui";

import { BlockContentItemsView } from "./block-content-items.view";
import { BlockContentSidebarView } from "./block-content-sidebar.view";
import { blockContentViewStyles as styles } from "./block-content.view.styles";
import { defaultBlockHeadingLevel, toHeadingTag } from "../../../../lib/heading-level";

import type { BlockContentData } from "../block-content.schema";
import type { BlockViewProps } from "../../../../models/block-definition.model";

type BlockContentViewProps = BlockContentData & {
  defaultExpandedIds?: string[];
};

export const BlockContentView = ({
  title,
  items,
  sidebarItems,
  defaultExpandedIds,
  sectionHeadingLevel = defaultBlockHeadingLevel,
}: BlockContentViewProps & BlockViewProps) => {
  return (
    <Section paddingY="md" className={styles.section}>
      <Container width={{ base: "extended", lg: "default" }}>
        <div className={styles.layout} data-sidebar={sidebarItems.length > 0 || undefined}>
          <div className={styles.main}>
            <Typography.Heading component={toHeadingTag(2, sectionHeadingLevel)} size="xl" className={styles.title}>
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
