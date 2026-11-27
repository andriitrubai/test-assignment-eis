import Image from "next/image";
import { BackgroundPattern, CardHorizontal, Container, Grid, Section, Stack, Typography } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";

import { blockCardsGridViewStyles as styles } from "./block-cards-grid.view.styles";

import type { BlockCardsGridData } from "../block-cards-grid.schema";

const imageFallbackSize = { width: 686, height: 408 };

export const BlockCardsGridView = ({ title, items }: BlockCardsGridData) => {
  return (
    <Section paddingY="md" className={styles.root}>
      <Container>
        <Stack direction="column" gap={{ base: "12", xs: "16" }}>
          {title && (
            <Typography.Heading component="h2" size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
          )}
          <div className={styles.content}>
            <BackgroundPattern pattern="3" />
            <Grid.Root columns={{ xs: "2" }} gap="xs" className={styles.grid}>
              {items.map((item) => (
                <CardHorizontal
                  key={`${item.title}-${item.description}`}
                  layout="responsive"
                  headline={item.title}
                  description={item.description}
                  href={toContentLinkHref(item.link) ?? undefined}
                  image={
                    item.image && (
                      <Image
                        src={item.image.src}
                        alt=""
                        width={item.image.width ?? imageFallbackSize.width}
                        height={item.image.height ?? imageFallbackSize.height}
                        sizes="(min-width: 1280px) 316px, (min-width: 640px) 50vw, 100vw"
                      />
                    )
                  }
                />
              ))}
            </Grid.Root>
          </div>
        </Stack>
      </Container>
    </Section>
  );
};
