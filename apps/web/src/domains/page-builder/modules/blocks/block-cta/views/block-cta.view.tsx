import { Container, Section, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { BlockCtaButtonsView } from "./block-cta-buttons.view";
import { blockCtaViewStyles as styles } from "./block-cta.view.styles";

import type { BlockCtaData } from "../block-cta.schema";

export const BlockCtaView = ({ title, content, buttons }: BlockCtaData) => {
  return (
    <Section paddingY="md">
      <Container width="extended">
        <div className={styles.card} data-color-mode="bold">
          <div className={styles.heading}>
            <Typography.Heading component="h2" size="xxl" className={styles.title}>
              {title}
            </Typography.Heading>
          </div>
          {(content || buttons.length > 0) && (
            <div className={styles.body}>
              <RichContent html={content} preset="lg" />
              {buttons.length > 0 && (
                <BlockCtaButtonsView
                  className={styles.buttons}
                  buttons={buttons.map((button) => ({
                    ...button,
                    iconLeftNode: button.iconLeft ? <ContentAsset name={button.iconLeft} /> : undefined,
                    iconRightNode: button.iconRight ? <ContentAsset name={button.iconRight} /> : undefined,
                  }))}
                />
              )}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
};
