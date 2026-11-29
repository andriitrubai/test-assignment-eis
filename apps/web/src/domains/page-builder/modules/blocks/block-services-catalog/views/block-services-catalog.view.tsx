import { Suspense } from "react";
import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { BlockServicesCatalogExplorerUrlView } from "./block-services-catalog-explorer-url.view";
import { BlockServicesCatalogExplorerView } from "./block-services-catalog-explorer.view";
import { blockServicesCatalogViewStyles as styles } from "./block-services-catalog.view.styles";
import { defaultBlockHeadingLevel, toHeadingTag } from "../../../../lib/heading-level";

import type { BlockServicesCatalogData } from "../block-services-catalog.schema";
import type { BlockViewProps } from "../../../../models/block-definition.model";

export const BlockServicesCatalogView = ({
  title,
  content,
  services,
  sectionHeadingLevel = defaultBlockHeadingLevel,
}: BlockServicesCatalogData & BlockViewProps) => {
  const icons = Object.fromEntries(
    services.map((service) => [service.id, <ContentAsset key={service.id} name={service.icon} size="48" />]),
  );

  return (
    <Section paddingY="md" className={styles.root}>
      <Container>
        <Stack direction="column" gap={{ base: "8", lg: "12" }}>
          <Stack direction="column" gap={{ base: "4", lg: "6" }} className={styles.heading}>
            <Typography.Heading component={toHeadingTag(2, sectionHeadingLevel)} size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            <RichContent html={content} preset="lg" className={styles.lead} />
          </Stack>
          <Suspense
            fallback={
              <BlockServicesCatalogExplorerView
                services={services}
                icons={icons}
                searchParams={null}
                sectionHeadingLevel={sectionHeadingLevel}
              />
            }
          >
            <BlockServicesCatalogExplorerUrlView
              services={services}
              icons={icons}
              sectionHeadingLevel={sectionHeadingLevel}
            />
          </Suspense>
        </Stack>
      </Container>
    </Section>
  );
};
