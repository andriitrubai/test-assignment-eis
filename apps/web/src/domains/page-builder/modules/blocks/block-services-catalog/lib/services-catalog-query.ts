import {
  isServiceStatus,
  isServiceTargetGroup,
  isServiceType,
  type ServiceStatus,
  type ServiceTargetGroup,
  type ServiceType,
} from "./services-catalog-options";

import type { BlockServicesCatalogServiceData } from "../block-services-catalog.schema";

export const servicesCatalogPageSize = 6;

export type ServicesCatalogQuery = {
  search: string;
  serviceTypes: ServiceType[];
  targetGroups: ServiceTargetGroup[];
  statuses: ServiceStatus[];
  page: number;
};

export type ServicesCatalogFilterKey = "serviceTypes" | "targetGroups" | "statuses";

export const emptyServicesCatalogQuery: ServicesCatalogQuery = {
  search: "",
  serviceTypes: [],
  targetGroups: [],
  statuses: [],
  page: 1,
};

const paramNames = {
  search: "q",
  serviceTypes: "type",
  targetGroups: "target",
  statuses: "status",
  page: "page",
} as const;

const unique = <TValue>(values: readonly TValue[]): TValue[] => [...new Set(values)];

export const parseServicesCatalogQuery = (params: URLSearchParams): ServicesCatalogQuery => {
  const page = Number(params.get(paramNames.page));

  return {
    search: params.get(paramNames.search)?.trim() ?? "",
    serviceTypes: unique(params.getAll(paramNames.serviceTypes).filter(isServiceType)),
    targetGroups: unique(params.getAll(paramNames.targetGroups).filter(isServiceTargetGroup)),
    statuses: unique(params.getAll(paramNames.statuses).filter(isServiceStatus)),
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
};

export const toServicesCatalogParams = (query: ServicesCatalogQuery, base?: URLSearchParams): URLSearchParams => {
  const params = new URLSearchParams(base);

  for (const name of Object.values(paramNames)) {
    params.delete(name);
  }

  if (query.search !== "") {
    params.set(paramNames.search, query.search);
  }

  for (const key of ["serviceTypes", "targetGroups", "statuses"] as const) {
    for (const value of query[key]) {
      params.append(paramNames[key], value);
    }
  }

  if (query.page > 1) {
    params.set(paramNames.page, String(query.page));
  }

  return params;
};

export const hasServicesCatalogFilters = (query: ServicesCatalogQuery): boolean => {
  return query.serviceTypes.length > 0 || query.targetGroups.length > 0 || query.statuses.length > 0;
};

const normalize = (value: string): string => {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("et");
};

const matchesSearch = (service: BlockServicesCatalogServiceData, search: string): boolean => {
  if (search === "") {
    return true;
  }

  const needle = normalize(search);

  return normalize(`${service.title} ${service.description ?? ""}`).includes(needle);
};

const matchesAny = <TValue>(selected: readonly TValue[], value: TValue): boolean => {
  return selected.length === 0 || selected.includes(value);
};

export const filterServices = (
  services: readonly BlockServicesCatalogServiceData[],
  query: ServicesCatalogQuery,
): BlockServicesCatalogServiceData[] => {
  return services.filter(
    (service) =>
      matchesSearch(service, query.search) &&
      matchesAny(query.serviceTypes, service.serviceType) &&
      matchesAny(query.targetGroups, service.targetGroup) &&
      matchesAny(query.statuses, service.status),
  );
};

export type ServicesCatalogPage = {
  items: BlockServicesCatalogServiceData[];
  page: number;
  totalPages: number;
};

export const paginateServices = (
  services: readonly BlockServicesCatalogServiceData[],
  page: number,
  pageSize = servicesCatalogPageSize,
): ServicesCatalogPage => {
  const totalPages = Math.max(1, Math.ceil(services.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * pageSize;

  return { items: services.slice(start, start + pageSize), page: current, totalPages };
};
