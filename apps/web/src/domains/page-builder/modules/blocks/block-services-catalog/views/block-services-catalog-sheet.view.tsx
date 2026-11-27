"use client";

import { Button, FilterButton, Link, Sheet } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { BlockServicesCatalogFiltersView } from "./block-services-catalog-filters.view";
import { blockServicesCatalogViewStyles as styles } from "./block-services-catalog.view.styles";

import type { ServicesCatalogFilterKey, ServicesCatalogQuery } from "../lib/services-catalog-query";

type BlockServicesCatalogSheetViewProps = {
  query: ServicesCatalogQuery;
  total: number;
  hasFilters: boolean;
  onChange: (name: ServicesCatalogFilterKey, values: string[]) => void;
  onClear: () => void;
};

export const BlockServicesCatalogSheetView = ({
  query,
  total,
  hasFilters,
  onChange,
  onClear,
}: BlockServicesCatalogSheetViewProps) => {
  const t = useTranslations("pageBuilder.blockServicesCatalog");

  return (
    <Sheet.Trigger>
      <FilterButton className={styles.filterTrigger}>{t("filterButton")}</FilterButton>
      <Sheet.Root
        title={t("filtersTitle")}
        closeLabel={t("closeFilters")}
        actions={hasFilters && <Link onPress={onClear}>{t("clearFilters")}</Link>}
        footer={<Button slot="close">{t("showResults", { count: total })}</Button>}
      >
        <BlockServicesCatalogFiltersView query={query} onChange={onChange} />
      </Sheet.Root>
    </Sheet.Trigger>
  );
};
