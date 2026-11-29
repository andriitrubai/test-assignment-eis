"use client";

import { Fragment, useId } from "react";
import { Checkbox, CheckboxGroup, Separator, Typography } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { blockServicesCatalogViewStyles as styles } from "./block-services-catalog.view.styles";

import type { ServicesCatalogFilterKey, ServicesCatalogQuery } from "../lib/services-catalog-query";

const filterGroups = [
  { name: "serviceTypes", values: ["knowledge_development", "skills_enhancement", "finding_financing"] },
  { name: "targetGroups", values: ["startup", "sme", "large_company"] },
  { name: "statuses", values: ["open", "closed", "coming_soon"] },
] as const satisfies readonly { name: ServicesCatalogFilterKey; values: readonly string[] }[];

type FilterGroup = (typeof filterGroups)[number];

type BlockServicesCatalogFiltersViewProps = {
  query: ServicesCatalogQuery;
  onChange: (name: ServicesCatalogFilterKey, values: string[]) => void;
};

const BlockServicesCatalogFilterGroupView = ({
  group,
  query,
  onChange,
}: BlockServicesCatalogFiltersViewProps & { group: FilterGroup }) => {
  const t = useTranslations("pageBuilder.blockServicesCatalog");
  const labelId = useId();

  return (
    <div className={styles.filterGroup}>
      <Typography.Text id={labelId} size="xl" weight="bold" color="main">
        {t(`groups.${group.name}`)}
      </Typography.Text>
      <CheckboxGroup
        aria-labelledby={labelId}
        value={query[group.name]}
        onChange={(selected) => onChange(group.name, selected)}
      >
        {group.values.map((value) => (
          <Checkbox key={value} value={value} data-testid={`catalog-filter-${group.name}-${value}`}>
            {t(`${group.name}.${value}` as Parameters<typeof t>[0])}
          </Checkbox>
        ))}
      </CheckboxGroup>
    </div>
  );
};

export const BlockServicesCatalogFiltersView = ({ query, onChange }: BlockServicesCatalogFiltersViewProps) => {
  return (
    <div className={styles.filterGroups}>
      {filterGroups.map((group, index) => (
        <Fragment key={group.name}>
          {index > 0 && <Separator.Line orientation="horizontal" variant="solid" />}
          <BlockServicesCatalogFilterGroupView group={group} query={query} onChange={onChange} />
        </Fragment>
      ))}
    </div>
  );
};
