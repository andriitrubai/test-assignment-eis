"use client";

import { useCallback, useMemo, useState } from "react";

import {
  filterServices,
  hasServicesCatalogFilters,
  paginateServices,
  parseServicesCatalogQuery,
  toServicesCatalogParams,
} from "../lib/services-catalog-query";

import type { BlockServicesCatalogServiceData } from "../block-services-catalog.schema";
import type { ServicesCatalogFilterKey, ServicesCatalogQuery } from "../lib/services-catalog-query";

type ServicesCatalogSearchParams = Pick<URLSearchParams, "get" | "getAll" | "toString">;

const writeQuery = (query: ServicesCatalogQuery) => {
  const params = toServicesCatalogParams(query, new URLSearchParams(window.location.search)).toString();
  const url = `${window.location.pathname}${params === "" ? "" : `?${params}`}${window.location.hash}`;

  window.history.pushState(null, "", url);
};

export const useServicesCatalogViewModel = (
  services: readonly BlockServicesCatalogServiceData[],
  searchParams: ServicesCatalogSearchParams | null,
) => {
  const paramsKey = searchParams?.toString() ?? "";
  const query = useMemo(() => parseServicesCatalogQuery(new URLSearchParams(paramsKey)), [paramsKey]);
  const [searchDraft, setSearchDraft] = useState(query.search);
  const [draftSource, setDraftSource] = useState(query.search);

  if (draftSource !== query.search) {
    setDraftSource(query.search);
    setSearchDraft(query.search);
  }

  const update = useCallback(
    (change: Partial<ServicesCatalogQuery>) => {
      writeQuery({ ...query, page: 1, ...change });
    },
    [query],
  );

  const matches = useMemo(() => filterServices(services, query), [services, query]);
  const result = useMemo(() => paginateServices(matches, query.page), [matches, query.page]);

  return {
    query,
    searchDraft,
    setSearchDraft,
    total: matches.length,
    items: result.items,
    page: result.page,
    totalPages: result.totalPages,
    hasFilters: hasServicesCatalogFilters(query),
    submitSearch: (value: string) => update({ search: value.trim() }),
    clearSearch: () => {
      setSearchDraft("");
      update({ search: "" });
    },
    setFilter: (key: ServicesCatalogFilterKey, values: string[]) => update({ [key]: values }),
    clearFilters: () => update({ serviceTypes: [], targetGroups: [], statuses: [] }),
    setPage: (page: number) => update({ page }),
  };
};

export type ServicesCatalogViewModel = ReturnType<typeof useServicesCatalogViewModel>;
