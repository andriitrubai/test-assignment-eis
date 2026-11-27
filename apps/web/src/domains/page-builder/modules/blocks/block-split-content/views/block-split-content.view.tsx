import { Container, Section, Typography } from "@eis/dds-ui";

import { RichContent } from "@/infra/content/index.server";

import { blockSplitContentViewStyles as styles } from "./block-split-content.view.styles";

import type { BlockSplitContentData } from "../block-split-content.schema";

export const BlockSplitContentView = ({ title, content }: BlockSplitContentData) => {
  return (
    <Section paddingY="md">
      <Container>
        <div className={styles.layout}>
          <Typography.Heading component="h2" size="xl" className={styles.title}>
            {title}
          </Typography.Heading>
          {content && <RichContent html={content} preset="lg" color="muted" lists="group" className={styles.content} />}
        </div>
      </Container>
    </Section>
  );
};
