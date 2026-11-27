import Image from "next/image";
import { Container, Stack, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { BlockHeroWithNumbersBreadcrumbView } from "./block-hero-with-numbers-breadcrumb.view";
import { BlockHeroWithNumbersButtonView } from "./block-hero-with-numbers-button.view";
import { blockHeroWithNumbersViewStyles as styles } from "./block-hero-with-numbers.view.styles";

import type { BlockHeroWithNumbersData } from "../block-hero-with-numbers.schema";

type BlockHeroWithNumbersHeroViewProps = Pick<
  BlockHeroWithNumbersData,
  "breadcrumbs" | "title" | "content" | "image" | "buttons"
>;

export const BlockHeroWithNumbersHeroView = ({
  breadcrumbs,
  title,
  content,
  image,
  buttons,
}: BlockHeroWithNumbersHeroViewProps) => {
  return (
    <section className={styles.hero}>
      <Container width="extended">
        <div className={styles.row}>
          <div className={styles.card}>
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.text}>
              {breadcrumbs.length > 0 && <BlockHeroWithNumbersBreadcrumbView breadcrumbs={breadcrumbs} />}
              <Typography.Heading component="h1" size="xxl" color="main" className={styles.title}>
                {title}
              </Typography.Heading>
              <RichContent html={content} preset="lg" color="muted" className={styles.lead} />
            </div>
            {buttons.length > 0 && (
              <Stack direction="row" gap="3" align="center" wrap className={styles.buttons}>
                {buttons.map((button, index) => (
                  <BlockHeroWithNumbersButtonView
                    key={index}
                    button={button}
                    iconLeft={button.iconLeft ? <ContentAsset name={button.iconLeft} /> : undefined}
                    iconRight={button.iconRight ? <ContentAsset name={button.iconRight} /> : undefined}
                  />
                ))}
              </Stack>
            )}
          </div>
          {image && (
            <div className={styles.media}>
              <div className={styles.image}>
                <Image src={image.src} alt="" fill sizes="(min-width: 1280px) 558px, 100vw" className={styles.photo} />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};
