"use client";

import { useId } from "react";
import { Tag, Typography } from "@eis/dds-ui";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/infra/routing";

import { toSiteSearchHref } from "../../../../lib/site-search";
import { SiteSearchFormView } from "../../../site-search/site-search-form.view";

import { blockHeroViewStyles as styles } from "./block-hero.view.styles";

type BlockHeroSearchViewProps = {
  popular: readonly string[];
};

export const BlockHeroSearchView = ({ popular }: BlockHeroSearchViewProps) => {
  const t = useTranslations("pageBuilder.blockHero");
  const locale = useLocale();
  const labelId = useId();

  return (
    <div className={styles.search}>
      <div className={styles.field}>
        <Typography.Text id={labelId} size="sm" weight="bold" color="main">
          {t("searchLabel")}
        </Typography.Text>
        <SiteSearchFormView
          labelId={labelId}
          submitLabel={t("searchSubmit")}
          clearLabel={t("searchClear")}
          testId="hero-search"
        />
      </div>
      {popular.length > 0 && (
        <div className={styles.topics} data-testid="hero-search-popular">
          <Typography.Text component="span" size="sm" color="muted">
            {t("popular")}
          </Typography.Text>
          {popular.map((item) => (
            <Tag key={item} component={Link} href={toSiteSearchHref(locale, item)} className={styles.topic}>
              {item}
            </Tag>
          ))}
        </div>
      )}
    </div>
  );
};
