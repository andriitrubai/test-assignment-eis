"use client";

import { useId } from "react";
import { Input, Tag, Typography } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { useBlockHeroSearchViewModel } from "../view-models/use-block-hero-search.vm";

import { blockHeroViewStyles as styles } from "./block-hero.view.styles";

const topicKeys = ["loanGuarantee", "export", "digitalisation"] as const;

export const BlockHeroSearchView = () => {
  const t = useTranslations("pageBuilder.blockHero");
  const labelId = useId();
  const { query, setQuery, selectTopic } = useBlockHeroSearchViewModel();

  return (
    <div className={styles.search}>
      <div className={styles.field}>
        <Typography.Text id={labelId} size="sm" weight="bold" color="main">
          {t("searchLabel")}
        </Typography.Text>
        <Input.Search
          aria-labelledby={labelId}
          value={query}
          onChange={setQuery}
          submitLabel={t("searchSubmit")}
          clearLabel={t("searchClear")}
        />
      </div>
      <div className={styles.topics}>
        <Typography.Text component="span" size="sm" color="muted">
          {t("popular")}
        </Typography.Text>
        {topicKeys.map((key) => (
          <Tag
            key={key}
            component="button"
            type="button"
            className={styles.topic}
            onClick={() => selectTopic(t(`topics.${key}`))}
          >
            {t(`topics.${key}`)}
          </Tag>
        ))}
      </div>
    </div>
  );
};
