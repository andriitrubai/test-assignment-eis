import { Icon } from "@eis/dds-assets";
import { Link, Typography, VideoPlayer } from "@eis/dds-ui";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { toContentLinkHref } from "@/infra/content";
import { RichContent } from "@/infra/content/index.server";

import { blockTabsViewStyles as styles } from "./block-tabs.view.styles";
import { toHeadingTag } from "../../../../lib/heading-level";

import type { BlockTabsVideoData } from "../block-tabs.schema";
import type { BlockHeadingLevel } from "../../../../models/block-definition.model";

type BlockTabsVideoViewProps = {
  video: BlockTabsVideoData;
  index: number;
  sectionHeadingLevel: BlockHeadingLevel;
};

export const BlockTabsVideoView = ({ video, index, sectionHeadingLevel }: BlockTabsVideoViewProps) => {
  const t = useTranslations("pageBuilder.blockTabs");
  const linkHref = video.link ? toContentLinkHref(video.link.link) : null;
  const isExternal = video.link === null || video.link.link?.type === "url";
  const label = video.link ? video.link.label : video.title === null ? t("videoLink", { index }) : null;
  const href = video.link ? linkHref : video.url;

  return (
    <article className={styles.card}>
      <VideoPlayer
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        mobile={{ base: true, lg: false }}
        playLabel={video.title === null ? t("playVideo", { index }) : t("play", { title: video.title })}
        image={
          video.image && (
            <Image src={video.image.src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={styles.image} />
          )
        }
      />
      {(video.title !== null || video.description !== null || (label !== null && href !== null)) && (
        <div className={styles.cardContent}>
          {(video.title !== null || video.description !== null) && (
            <div className={styles.cardText}>
              {video.title !== null && (
                <Typography.Heading
                  component={toHeadingTag(3, sectionHeadingLevel)}
                  size={{ base: "sm", lg: "md" }}
                  className={styles.cardTitle}
                >
                  {video.title}
                </Typography.Heading>
              )}
              <RichContent html={video.description} preset="base" />
            </div>
          )}
          {label !== null && href !== null && (
            <Link
              size={{ base: "sm", lg: "md" }}
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              icon={<Icon.ArrowRight className={styles.linkIcon} />}
            >
              {label}
            </Link>
          )}
        </div>
      )}
    </article>
  );
};
