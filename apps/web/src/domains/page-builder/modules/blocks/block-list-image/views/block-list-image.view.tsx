import Image from "next/image";

import { AspectRatio, BackgroundPattern, Container, Grid, Highlight, Section, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { blockListImageViewStyles as styles } from "./block-list-image.view.styles";
import { defaultBlockHeadingLevel, toHeadingTag } from "../../../../lib/heading-level";

import type { BlockListImageData } from "../block-list-image.schema";
import type { BlockViewProps } from "../../../../models/block-definition.model";

export const BlockListImageView = ({
  title,
  content1,
  content2,
  direction,
  image,
  items,
  sectionHeadingLevel = defaultBlockHeadingLevel,
}: BlockListImageData & BlockViewProps) => {
  return (
    <Section paddingY="md" className={styles.root}>
      <Container>
        <div className={styles.layout}>
          <div className={styles.heading}>
            <Typography.Heading component={toHeadingTag(2, sectionHeadingLevel)} size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            {(content1 || content2) && (
              <Grid.Root columns={{ xs: "2" }} className={styles.paragraphs}>
                <RichContent html={content1} preset="lg" />
                <RichContent html={content2} preset="lg" />
              </Grid.Root>
            )}
          </div>
          <div className={styles.body}>
            <BackgroundPattern />
            <Grid.Root columns={{ lg: "2" }} className={styles.content}>
              <Highlight.Column>
                {items.map((item) => (
                  <Highlight.Item
                    key={`${item.title}-${item.description}`}
                    component="li"
                    column
                    sideIcon
                    icon={<ContentAsset name={item.icon} size="64" />}
                    heading={item.title}
                  >
                    {item.description}
                  </Highlight.Item>
                ))}
              </Highlight.Column>
              {image && (
                <AspectRatio ratio="1-1" className={styles.media({ direction })}>
                  <Image src={image.src} alt="" fill sizes="(min-width: 1280px) 600px, 100vw" />
                </AspectRatio>
              )}
            </Grid.Root>
          </div>
        </div>
      </Container>
    </Section>
  );
};
