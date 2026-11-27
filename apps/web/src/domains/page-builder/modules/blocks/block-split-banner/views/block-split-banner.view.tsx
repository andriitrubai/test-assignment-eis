import Image from "next/image";
import { cx } from "@eis/dds-core/css";
import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { BlockSplitBannerButtonView } from "./block-split-banner-button.view";
import { blockSplitBannerViewStyles as styles } from "./block-split-banner.view.styles";

import type { BlockSplitBannerData } from "../block-split-banner.schema";

export const BlockSplitBannerView = ({ direction, title, content, image, buttons }: BlockSplitBannerData) => {
  return (
    <Section paddingY="md">
      <Container width="extended">
        <div className={cx(styles.layout, direction === "rtl" && styles.layoutReversed)}>
          <div className={styles.card} data-color-mode="bold">
            <div className={styles.text}>
              <Typography.Heading component="h2" size="xxl" className={styles.title}>
                {title}
              </Typography.Heading>
              <RichContent html={content} preset="lg" />
            </div>
            {buttons.length > 0 && (
              <Stack direction="row" gap="3" align="center" wrap className={styles.buttons}>
                {buttons.map((button, index) => (
                  <BlockSplitBannerButtonView
                    key={index}
                    button={button}
                    iconLeft={button.iconLeft ? <ContentAsset name={button.iconLeft} /> : undefined}
                    iconRight={button.iconRight ? <ContentAsset name={button.iconRight} /> : undefined}
                  />
                ))}
              </Stack>
            )}
          </div>
          <div className={cx(styles.media, direction === "rtl" ? styles.mediaOverlapReversed : styles.mediaOverlap)}>
            {image && (
              <Image src={image.src} alt="" fill sizes="(min-width: 1280px) 50vw, 100vw" className={styles.image} />
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
};
