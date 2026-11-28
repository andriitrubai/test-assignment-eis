import { Suspense } from "react";
import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { BlockServicesCatalogExplorerUrlView } from "./block-services-catalog-explorer-url.view";
import { BlockServicesCatalogExplorerView } from "./block-services-catalog-explorer.view";
import { blockServicesCatalogViewStyles as styles } from "./block-services-catalog.view.styles";

import type { BlockServicesCatalogData } from "../block-services-catalog.schema";

export const BlockServicesCatalogView = ({ title, content, services }: BlockServicesCatalogData) => {
  const icons = Object.fromEntries(
    services.map((service) => [service.id, <ContentAsset key={service.id} name={service.icon} size="48" />]),
  );

  return (
    <Section paddingY="md" className={styles.root}>
      <Container>
        <Stack direction="column" gap={{ base: "8", lg: "12" }}>
          <Stack direction="column" gap={{ base: "4", lg: "6" }} className={styles.heading}>
            <Typography.Heading component="h2" size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            <RichContent html={content} preset="lg" className={styles.lead} />
          </Stack>
          <Suspense
            fallback={<BlockServicesCatalogExplorerView services={services} icons={icons} searchParams={null} />}
          >
            <BlockServicesCatalogExplorerUrlView services={services} icons={icons} />
          </Suspense>
        </Stack>
      </Container>
    </Section>
  );
};
