"use client";

import { Tag } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { blockHeroServiceViewStyles as styles } from "./block-hero-service.view.styles";

import type { BlockHeroServiceData } from "../block-hero-service.schema";

type BlockHeroServiceTagsViewProps = Pick<BlockHeroServiceData, "serviceType" | "serviceStatus">;

export const BlockHeroServiceTagsView = ({ serviceType, serviceStatus }: BlockHeroServiceTagsViewProps) => {
  const t = useTranslations("pageBuilder.blockServicesCatalog");

  return (
    <div className={styles.tags}>
      {serviceType && (
        <Tag tone="brand" variant="light" size="md">
          {t(`serviceTypes.${serviceType}`)}
        </Tag>
      )}
      {serviceStatus && (
        <Tag tone="brand" variant="light" size="md">
          {t(`statuses.${serviceStatus}`)}
        </Tag>
      )}
    </div>
  );
};
