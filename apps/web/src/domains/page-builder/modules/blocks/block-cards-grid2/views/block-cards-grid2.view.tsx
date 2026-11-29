import { CardMinimal, Container, Section, Stack, Typography } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { RichContent } from "@/infra/content/index.server";

import { BlockCardsGrid2GridView } from "./block-cards-grid2-grid.view";
import { blockCardsGrid2ViewStyles as styles } from "./block-cards-grid2.view.styles";
import { defaultBlockHeadingLevel, toHeadingTag } from "../../../../lib/heading-level";

import type { BlockCardsGrid2Data } from "../block-cards-grid2.schema";
import type { BlockViewProps } from "../../../../models/block-definition.model";

export const BlockCardsGrid2View = ({
  title,
  content,
  columnsCount,
  items,
  sectionHeadingLevel = defaultBlockHeadingLevel,
}: BlockCardsGrid2Data & BlockViewProps) => {
  return (
    <Section paddingY="md">
      <Container>
        <Stack direction="column" gap="12">
          <Stack direction="column" gap={{ base: "4", xs: "6" }}>
            <Typography.Heading component={toHeadingTag(2, sectionHeadingLevel)} size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            <RichContent html={content} preset="lg" className={styles.lead} />
          </Stack>
          {items.length > 0 && (
            <BlockCardsGrid2GridView columnsCount={columnsCount}>
              {items.map((item, index) => (
                <CardMinimal
                  key={`${index}-${item.title}`}
                  headline={item.title}
                  description={item.description}
                  href={toContentLinkHref(item.link) ?? undefined}
                />
              ))}
            </BlockCardsGrid2GridView>
          )}
        </Stack>
      </Container>
    </Section>
  );
};
