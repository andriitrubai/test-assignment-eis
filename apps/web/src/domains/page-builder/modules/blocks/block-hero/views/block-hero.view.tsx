import { Container, Section, Typography } from "@eis/dds-ui";

import { RichContent } from "@/infra/content/index.server";

import { splitBlockHeroTitle } from "../lib/block-hero-text";

import { BlockHeroSearchView } from "./block-hero-search.view";
import { BlockHeroVisualView } from "./block-hero-visual.view";
import { blockHeroViewStyles as styles } from "./block-hero.view.styles";

import type { BlockHeroData } from "../block-hero.schema";

type BlockHeroViewProps = BlockHeroData & {
  popular?: readonly string[];
};

export const BlockHeroView = ({ supTitle, title, content, image, showSearchBar, popular = [] }: BlockHeroViewProps) => {
  const heading = splitBlockHeroTitle(title);

  return (
    <Section paddingY="lg" className={styles.root}>
      <Container>
        <div className={styles.layout}>
          <div className={styles.content}>
            <div className={styles.text}>
              {supTitle && (
                <Typography.Text size="lg" color="muted" className={styles.lead}>
                  {supTitle}
                </Typography.Text>
              )}
              <Typography.Heading component="h1" size="xxl" className={styles.title}>
                {heading.text}
                {heading.dot && <span className={styles.dot}>.</span>}
              </Typography.Heading>
              <RichContent html={content} preset="lg" color="muted" className={styles.lead} />
            </div>
            {showSearchBar && <BlockHeroSearchView popular={popular} />}
          </div>
          <BlockHeroVisualView image={image} />
        </div>
      </Container>
    </Section>
  );
};
