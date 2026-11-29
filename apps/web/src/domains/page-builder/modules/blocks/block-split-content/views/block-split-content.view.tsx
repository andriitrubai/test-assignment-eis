import { Container, Section, Typography } from "@eis/dds-ui";

import { RichContent } from "@/infra/content/index.server";

import { blockSplitContentViewStyles as styles } from "./block-split-content.view.styles";
import { defaultBlockHeadingLevel, toHeadingTag } from "../../../../lib/heading-level";

import type { BlockSplitContentData } from "../block-split-content.schema";
import type { BlockViewProps } from "../../../../models/block-definition.model";

export const BlockSplitContentView = ({
  title,
  content,
  sectionHeadingLevel = defaultBlockHeadingLevel,
}: BlockSplitContentData & BlockViewProps) => {
  return (
    <Section paddingY="md">
      <Container>
        <div className={styles.layout}>
          <Typography.Heading component={toHeadingTag(2, sectionHeadingLevel)} size="xl" className={styles.title}>
            {title}
          </Typography.Heading>
          {content && <RichContent html={content} preset="lg" color="muted" lists="group" className={styles.content} />}
        </div>
      </Container>
    </Section>
  );
};
