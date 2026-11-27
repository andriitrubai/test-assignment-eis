"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  emptyServicesCatalogQuery,
  filterServices,
  hasServicesCatalogFilters,
  paginateServices,
  parseServicesCatalogQuery,
  toServicesCatalogParams,
} from "../lib/services-catalog-query";

import type { BlockServicesCatalogServiceData } from "../block-services-catalog.schema";
import type { ServicesCatalogFilterKey, ServicesCatalogQuery } from "../lib/services-catalog-query";

const readQuery = (): ServicesCatalogQuery => parseServicesCatalogQuery(new URLSearchParams(window.location.search));

const writeQuery = (query: ServicesCatalogQuery) => {
  const params = toServicesCatalogParams(query, new URLSearchParams(window.location.search)).toString();
  const url = `${window.location.pathname}${params === "" ? "" : `?${params}`}${window.location.hash}`;

  window.history.pushState(window.history.state, "", url);
};

export const useServicesCatalogViewModel = (services: readonly BlockServicesCatalogServiceData[]) => {
  const [query, setQuery] = useState<ServicesCatalogQuery>(emptyServicesCatalogQuery);
  const [searchDraft, setSearchDraft] = useState("");

  useEffect(() => {
    const sync = () => {
      const next = readQuery();

      setQuery(next);
      setSearchDraft(next.search);
    };

    sync();
    window.addEventListener("popstate", sync);

    return () => window.removeEventListener("popstate", sync);
  }, []);

  const update = useCallback(
    (change: Partial<ServicesCatalogQuery>) => {
      const next = { ...query, page: 1, ...change };

      setQuery(next);
      writeQuery(next);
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
