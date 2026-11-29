import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import { RichContent } from "@/infra/content/index.server";

import { BlockTabsGroupView } from "./block-tabs-group.view";
import { BlockTabsTabsView } from "./block-tabs-tabs.view";
import { blockTabsViewStyles as styles } from "./block-tabs.view.styles";
import { defaultBlockHeadingLevel, toHeadingTag } from "../../../../lib/heading-level";

import type { BlockTabsData } from "../block-tabs.schema";
import type { BlockViewProps } from "../../../../models/block-definition.model";

export const BlockTabsView = ({
  title,
  description,
  groups,
  sectionHeadingLevel = defaultBlockHeadingLevel,
}: BlockTabsData & BlockViewProps) => {
  const [single] = groups;
  const isSingle = groups.length === 1 && single !== undefined && single.label === null;
  const tabs = groups.flatMap((group) => (group.label === null ? [] : [{ ...group, label: group.label }]));

  return (
    <Section paddingY="md">
      <Container>
        <Stack direction="column" gap={isSingle ? { base: "8", lg: "12" } : "8"}>
          <Stack direction="column" gap={{ base: "4", xs: "6" }}>
            <Typography.Heading component={toHeadingTag(2, sectionHeadingLevel)} size="xl" className={styles.title}>
              {title}
            </Typography.Heading>
            <RichContent html={description} preset="lg" className={styles.lead} />
          </Stack>
          {isSingle ? (
            <BlockTabsGroupView group={single} withHeading={false} sectionHeadingLevel={sectionHeadingLevel} />
          ) : (
            <BlockTabsTabsView
              label={title}
              tabs={tabs.map((group) => ({
                id: group.id,
                label: group.label,
                panel: <BlockTabsGroupView group={group} withHeading sectionHeadingLevel={sectionHeadingLevel} />,
              }))}
            />
          )}
        </Stack>
      </Container>
    </Section>
  );
};
