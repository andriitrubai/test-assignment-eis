import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import { RichContent } from "@/infra/content/index.server";

import { BlockAttachmentsListView } from "./block-attachments-list.view";
import { blockAttachmentsViewStyles as styles } from "./block-attachments.view.styles";
import { defaultBlockHeadingLevel, toHeadingTag } from "../../../../lib/heading-level";

import type { BlockAttachmentsData } from "../block-attachments.schema";
import type { BlockViewProps } from "../../../../models/block-definition.model";

export const BlockAttachmentsView = ({
  title,
  content,
  items,
  sectionHeadingLevel = defaultBlockHeadingLevel,
}: BlockAttachmentsData & BlockViewProps) => {
  return (
    <Section paddingY="md">
      <Container>
        <Stack direction="column" gap={{ base: "8", xs: "12" }}>
          <Stack direction="column" gap={{ base: "4", xs: "6" }}>
            <Typography.Heading component={toHeadingTag(2, sectionHeadingLevel)} size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            <RichContent html={content} preset="lg" className={styles.lead} />
          </Stack>
          {items.length > 0 && <BlockAttachmentsListView items={items} />}
        </Stack>
      </Container>
    </Section>
  );
};
