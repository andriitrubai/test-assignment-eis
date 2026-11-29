import { cx } from "@eis/dds-core/css";
import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import { ContentAsset, RichContent } from "@/infra/content/index.server";

import { BlockContactFormFormView } from "./block-contact-form-form.view";
import { BlockContactFormLinksView } from "./block-contact-form-links.view";
import { blockContactFormViewStyles as styles } from "./block-contact-form.view.styles";

import type { BlockContactFormData } from "../block-contact-form.schema";

const linkIconSize = { base: "16", lg: "18" } as const;

type BlockContactFormViewProps = BlockContactFormData & {
  turnstileSiteKey?: string;
};

export const BlockContactFormView = ({
  title,
  content,
  formTitle,
  items,
  turnstileSiteKey,
}: BlockContactFormViewProps) => {
  return (
    <Section paddingY="md">
      <Container>
        <Stack direction="column" gap={{ base: "8", lg: "12" }}>
          <Stack direction="column" gap={{ base: "4", xs: "6" }}>
            <Typography.Heading component="h2" size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            <RichContent html={content} preset="lg" className={styles.lead} />
          </Stack>
          <div className={styles.layout}>
            {items.length > 0 && (
              <div className={styles.items}>
                {items.map((item, index) => (
                  <div key={`${index}-${item.title}`} className={styles.card}>
                    <div className={styles.itemContent}>
                      <div className={styles.itemText}>
                        <Typography.Heading component="h3" size="lg" className={styles.itemTitle}>
                          {item.title}
                        </Typography.Heading>
                        <Typography.Text size="base">{item.description}</Typography.Text>
                      </div>
                      {item.links.length > 0 && (
                        <BlockContactFormLinksView
                          className={styles.links}
                          links={item.links.map((link) => ({
                            ...link,
                            iconLeftNode: link.iconLeft ? (
                              <ContentAsset name={link.iconLeft} size={linkIconSize} />
                            ) : undefined,
                            iconRightNode: link.iconRight ? (
                              <ContentAsset name={link.iconRight} size={linkIconSize} />
                            ) : undefined,
                          }))}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className={cx(styles.card, styles.formCard)}>
              {formTitle && (
                <Typography.Heading component="h3" size="sm" className={styles.formTitle}>
                  {formTitle}
                </Typography.Heading>
              )}
              <BlockContactFormFormView turnstileSiteKey={turnstileSiteKey} />
            </div>
          </div>
        </Stack>
      </Container>
    </Section>
  );
};
