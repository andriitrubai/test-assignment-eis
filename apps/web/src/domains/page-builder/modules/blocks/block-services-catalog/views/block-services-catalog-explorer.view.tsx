"use client";

import { useRef } from "react";
import {
  CardService,
  EmptyState,
  Grid,
  Input,
  Keywords,
  Link,
  Pagination,
  Separator,
  Tag,
  Typography,
} from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { useServicesCatalogViewModel } from "../view-models/use-services-catalog.vm";

import { BlockServicesCatalogFiltersView } from "./block-services-catalog-filters.view";
import { BlockServicesCatalogSheetView } from "./block-services-catalog-sheet.view";
import { blockServicesCatalogViewStyles as styles } from "./block-services-catalog.view.styles";
import { toHeadingTag } from "../../../../lib/heading-level";

import type { BlockHeadingLevel } from "../../../../models/block-definition.model";
import type { BlockServicesCatalogServiceData } from "../block-services-catalog.schema";
import type { ReactNode } from "react";

export type BlockServicesCatalogExplorerViewProps = {
  services: readonly BlockServicesCatalogServiceData[];
  icons: Readonly<Record<string, ReactNode>>;
  searchParams: Parameters<typeof useServicesCatalogViewModel>[1];
  sectionHeadingLevel?: BlockHeadingLevel;
};

export const BlockServicesCatalogExplorerView = ({
  services,
  icons,
  searchParams,
  sectionHeadingLevel = 2,
}: BlockServicesCatalogExplorerViewProps) => {
  const t = useTranslations("pageBuilder.blockServicesCatalog");
  const vm = useServicesCatalogViewModel(services, searchParams);
  const resultsRef = useRef<HTMLDivElement>(null);

  const changePage = (page: number) => {
    vm.setPage(page);
    resultsRef.current?.scrollIntoView({ block: "start" });
  };

  const searchProps = {
    "aria-label": t("searchLabel"),
    placeholder: t("searchPlaceholder"),
    clearLabel: t("searchClear"),
    value: vm.searchDraft,
    onChange: vm.setSearchDraft,
    onSubmit: vm.submitSearch,
    onClear: vm.clearSearch,
  };

  const count = (
    <Typography.Text size="sm" weight="bold" color="muted" role="status" data-testid="catalog-count">
      {t("count", { count: vm.total })}
    </Typography.Text>
  );

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label={t("filtersTitle")} data-testid="catalog-filters">
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarTitleRow}>
            <Typography.Heading component={toHeadingTag(3, sectionHeadingLevel)} size="md" color="main">
              {t("filtersTitle")}
            </Typography.Heading>
            <Link isDisabled={!vm.hasFilters} onPress={vm.clearFilters}>
              {t("clearFilters")}
            </Link>
          </div>
          <Separator.Line orientation="horizontal" variant="solid" />
        </div>
        <BlockServicesCatalogFiltersView query={vm.query} onChange={vm.setFilter} />
      </aside>
      <div ref={resultsRef} className={styles.results}>
        <div className={styles.searchArea}>
          <Input.Search {...searchProps} submitLabel={t("searchSubmit")} className={styles.searchDesktop} />
          <Input.Search {...searchProps} hideSubmit className={styles.searchMobile} />
          <div className={styles.toolbar}>
            {count}
            <BlockServicesCatalogSheetView
              query={vm.query}
              total={vm.total}
              hasFilters={vm.hasFilters}
              onChange={vm.setFilter}
              onClear={vm.clearFilters}
            />
          </div>
        </div>
        {vm.total === 0 ? (
          <EmptyState.Root
            illustration={<EmptyState.Files />}
            title={t("emptyTitle")}
            description={t("emptyDescription")}
          />
        ) : (
          <div className={styles.content}>
            <Grid.Root columns={{ xs: "2" }} className={styles.cards}>
              {vm.items.map((service) => (
                <CardService
                  key={service.id}
                  data-testid="catalog-service-card"
                  href={service.href}
                  headline={service.title}
                  description={service.description}
                  icon={icons[service.id]}
                  keywords={
                    <Keywords wrap={false}>
                      <Tag tone="brand" size="sm">
                        {t(`statuses.${service.status}`)}
                      </Tag>
                    </Keywords>
                  }
                  meta={service.meta}
                />
              ))}
            </Grid.Root>
            {vm.totalPages > 1 && (
              <Pagination
                type={{ base: "default", lg: "full-width" }}
                className={styles.pagination}
                aria-label={t("pagination")}
                page={vm.page}
                totalPages={vm.totalPages}
                onPageChange={changePage}
                previousLabel={t("paginationPrevious")}
                nextLabel={t("paginationNext")}
                getPageLabel={(page) => t("paginationPage", { page })}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
