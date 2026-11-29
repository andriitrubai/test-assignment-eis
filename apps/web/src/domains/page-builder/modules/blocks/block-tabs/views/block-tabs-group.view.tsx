import { Icon } from "@eis/dds-assets";
import { Link, Stack, Typography } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { RichContent } from "@/infra/content/index.server";

import { BlockTabsFilesView } from "./block-tabs-files.view";
import { BlockTabsVideoView } from "./block-tabs-video.view";
import { blockTabsViewStyles as styles } from "./block-tabs.view.styles";
import { toHeadingTag } from "../../../../lib/heading-level";

import type { BlockTabsGroupData, BlockTabsItemData, BlockTabsVideoData } from "../block-tabs.schema";
import type { BlockHeadingLevel } from "../../../../models/block-definition.model";

type BlockTabsGroupViewProps = {
  group: BlockTabsGroupData;
  withHeading: boolean;
  sectionHeadingLevel: BlockHeadingLevel;
};

type BlockTabsSegment =
  | { type: "videos"; videos: { video: BlockTabsVideoData; index: number }[] }
  | Exclude<BlockTabsItemData, BlockTabsVideoData>;

const toSegments = (items: BlockTabsItemData[]): BlockTabsSegment[] => {
  let videoIndex = 0;

  return items.reduce<BlockTabsSegment[]>((segments, item) => {
    if (item.type !== "video") {
      return [...segments, item];
    }

    videoIndex += 1;
    const last = segments.at(-1);
    const entry = { video: item, index: videoIndex };

    return last?.type === "videos"
      ? [...segments.slice(0, -1), { ...last, videos: [...last.videos, entry] }]
      : [...segments, { type: "videos", videos: [entry] }];
  }, []);
};

const leadCount = (items: BlockTabsItemData[]) => {
  const index = items.findIndex((item) => item.type !== "text");

  return index === -1 ? items.length : index;
};

const BlockTabsSegmentView = ({
  segment,
  sectionHeadingLevel,
}: {
  segment: BlockTabsSegment;
  sectionHeadingLevel: BlockHeadingLevel;
}) => {
  switch (segment.type) {
    case "videos":
      return (
        <div className={styles.grid}>
          {segment.videos.map(({ video, index }) => (
            <BlockTabsVideoView
              key={`${index}-${video.url}`}
              video={video}
              index={index}
              sectionHeadingLevel={sectionHeadingLevel}
            />
          ))}
        </div>
      );
    case "text":
      return <RichContent html={segment.content} preset="base" className={styles.lead} />;
    case "file":
      return (
        <BlockTabsFilesView
          title={null}
          content={null}
          files={[segment.file]}
          sectionHeadingLevel={sectionHeadingLevel}
        />
      );
    case "files":
      return (
        <BlockTabsFilesView
          title={segment.title}
          content={segment.content}
          files={segment.files}
          sectionHeadingLevel={sectionHeadingLevel}
        />
      );
    case "links":
      return (
        <div className={styles.section}>
          {segment.title !== null && (
            <Typography.Heading component={toHeadingTag(4, sectionHeadingLevel)} size="xs">
              {segment.title}
            </Typography.Heading>
          )}
          <div className={styles.links}>
            {segment.links.map((item, index) => {
              const href = toContentLinkHref(item.link);
              const isExternal = item.link?.type === "url";

              return (
                href !== null && (
                  <Link
                    key={`${index}-${item.label}`}
                    size={{ base: "sm", lg: "md" }}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    icon={<Icon.ArrowRight className={styles.linkIcon} />}
                  >
                    {item.label}
                  </Link>
                )
              );
            })}
          </div>
        </div>
      );
  }
};

export const BlockTabsGroupView = ({ group, withHeading, sectionHeadingLevel }: BlockTabsGroupViewProps) => {
  const leads = withHeading ? group.items.slice(0, leadCount(group.items)) : [];
  const isTextOnly = leads.length === group.items.length;
  const segments = toSegments(group.items.slice(leads.length));

  return (
    <div className={styles.group}>
      {withHeading && (
        <Stack direction="column" gap={{ base: "4", xs: "6" }}>
          <Typography.Heading component={toHeadingTag(3, sectionHeadingLevel)} size="sm" className={styles.groupTitle}>
            {group.label}
          </Typography.Heading>
          {leads.map(
            (lead, index) =>
              lead.type === "text" && (
                <RichContent
                  key={index}
                  html={lead.content}
                  preset={isTextOnly ? "lg" : "base"}
                  className={isTextOnly ? styles.text : styles.lead}
                />
              ),
          )}
        </Stack>
      )}
      {segments.length > 0 && (
        <div className={styles.content}>
          {segments.map((segment, index) => (
            <BlockTabsSegmentView key={index} segment={segment} sectionHeadingLevel={sectionHeadingLevel} />
          ))}
        </div>
      )}
    </div>
  );
};
