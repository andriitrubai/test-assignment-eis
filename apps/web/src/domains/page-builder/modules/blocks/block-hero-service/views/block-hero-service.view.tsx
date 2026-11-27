import { Container, Section, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { BlockHeroServiceBreadcrumbView } from "./block-hero-service-breadcrumb.view";
import { BlockHeroServiceButtonsView } from "./block-hero-service-buttons.view";
import { BlockHeroServicePatternView } from "./block-hero-service-pattern.view";
import { BlockHeroServiceTagsView } from "./block-hero-service-tags.view";
import { blockHeroServiceViewStyles as styles } from "./block-hero-service.view.styles";

import type { BlockHeroServiceData } from "../block-hero-service.schema";

export const BlockHeroServiceView = ({
  breadcrumbs,
  serviceType,
  serviceStatus,
  title,
  content,
  buttons,
}: BlockHeroServiceData) => {
  return (
    <Section paddingY="md" className={styles.section}>
      <Container>
        <div className={styles.layout}>
          <div className={styles.main}>
            <BlockHeroServicePatternView />
            <div className={styles.text}>
              {breadcrumbs.length > 0 && <BlockHeroServiceBreadcrumbView breadcrumbs={breadcrumbs} />}
              <div className={styles.content}>
                {(serviceType || serviceStatus) && (
                  <BlockHeroServiceTagsView serviceType={serviceType} serviceStatus={serviceStatus} />
                )}
                <Typography.Heading component="h1" size="xxl" color="main" className={styles.title}>
                  {title}
                </Typography.Heading>
                <RichContent html={content} preset="lg" color="muted" className={styles.lead} />
              </div>
            </div>
          </div>
          {buttons.length > 0 && (
            <BlockHeroServiceButtonsView
              buttons={buttons.map((button) => ({
                ...button,
                iconLeftNode: button.iconLeft ? <ContentAsset name={button.iconLeft} /> : undefined,
                iconRightNode: button.iconRight ? <ContentAsset name={button.iconRight} /> : undefined,
              }))}
            />
          )}
        </div>
      </Container>
    </Section>
  );
};
