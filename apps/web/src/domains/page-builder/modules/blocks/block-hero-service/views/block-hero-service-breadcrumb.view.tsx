"use client";

import { Breadcrumb } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import type { BlockHeroServiceCrumbData } from "../block-hero-service.schema";

type BlockHeroServiceBreadcrumbViewProps = {
  breadcrumbs: readonly BlockHeroServiceCrumbData[];
};

export const BlockHeroServiceBreadcrumbView = ({ breadcrumbs }: BlockHeroServiceBreadcrumbViewProps) => {
  const t = useTranslations("pageBuilder.blockHeroService");

  return (
    <Breadcrumb.Root aria-label={t("breadcrumbLabel")} expandLabel={t("breadcrumbExpand")}>
      {breadcrumbs.map((crumb) => (
        <Breadcrumb.Item key={crumb.href} href={crumb.href}>
          {crumb.title}
        </Breadcrumb.Item>
      ))}
    </Breadcrumb.Root>
  );
};
