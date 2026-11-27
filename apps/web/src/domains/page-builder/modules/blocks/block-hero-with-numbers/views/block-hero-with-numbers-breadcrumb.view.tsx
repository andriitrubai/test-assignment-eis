"use client";

import { Breadcrumb } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import type { BlockHeroWithNumbersCrumbData } from "../block-hero-with-numbers.schema";

type BlockHeroWithNumbersBreadcrumbViewProps = {
  breadcrumbs: readonly BlockHeroWithNumbersCrumbData[];
};

export const BlockHeroWithNumbersBreadcrumbView = ({ breadcrumbs }: BlockHeroWithNumbersBreadcrumbViewProps) => {
  const t = useTranslations("pageBuilder.blockHeroWithNumbers");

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
