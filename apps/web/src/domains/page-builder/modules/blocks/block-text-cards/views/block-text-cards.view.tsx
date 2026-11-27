import { CardMinimal, Container, Grid, Section, Stack, Typography } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { RichContent } from "@/infra/content/index.server";

import { BlockTextCardsButtonsView } from "./block-text-cards-buttons.view";
import { blockTextCardsViewStyles as styles } from "./block-text-cards.view.styles";

import type { BlockTextCardsData } from "../block-text-cards.schema";

export const BlockTextCardsView = ({ title, content, items, buttons }: BlockTextCardsData) => {
  return (
    <Section paddingY="md" className={styles.root}>
      <Container>
        <Grid.Root columns="2" gap={{ base: "lg", xs: "md" }}>
          <Grid.Item span={{ base: "full", xs: "1" }} className={styles.heading}>
            <Stack direction="column" gap="6">
              <Typography.Heading component="h2" size="xl" className={styles.title}>
                {title}
              </Typography.Heading>
              <RichContent html={content} preset="lg" className={styles.lead} />
              {buttons.length > 0 && <BlockTextCardsButtonsView buttons={buttons} className={styles.buttons} />}
            </Stack>
          </Grid.Item>
          <Grid.Item span={{ base: "full", xs: "1" }} className={styles.content}>
            <Stack direction="column" gap="xs">
              {items.map((item, index) => (
                <CardMinimal
                  key={`${index}-${item.title}`}
                  layout="horizontal"
                  headline={item.title}
                  description={item.description}
                  href={toContentLinkHref(item.link) ?? undefined}
                />
              ))}
            </Stack>
          </Grid.Item>
        </Grid.Root>
      </Container>
    </Section>
  );
};
