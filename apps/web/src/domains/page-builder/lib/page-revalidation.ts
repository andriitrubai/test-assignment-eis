import { hasLocale } from "next-intl";

import type { PageRevalidationTarget } from "../models/page-revalidation.model";
import type { Locale } from "next-intl";

const maxPathLength = 1000;
const pageIdPattern = /^[1-9]\d{0,15}$/;

const isValidPath = (path: string): boolean => {
  return (
    path.startsWith("/") &&
    path.length <= maxPathLength &&
    !path.includes("//") &&
    !/[?#\\\s]/.test(path) &&
    !path.split("/").includes("..") &&
    !path.split("/").includes(".")
  );
};

const normalizePath = (path: string): string => {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
};

export const isAllPagesRevalidation = (input: unknown): boolean => {
  return typeof input === "object" && input !== null && "all" in input && input.all === true;
};

export const toPageId = (input: unknown): string | null => {
  if (typeof input !== "object" || input === null || !("id" in input)) {
    return null;
  }

  const { id } = input;

  if (typeof id === "number" && Number.isSafeInteger(id) && id > 0) {
    return String(id);
  }

  return typeof id === "string" && pageIdPattern.test(id) ? id : null;
};

export const toPageRevalidationTarget = (input: unknown, locales: readonly Locale[]): PageRevalidationTarget | null => {
  if (typeof input !== "object" || input === null || !("locale" in input) || !("path" in input)) {
    return null;
  }

  const { locale, path } = input;

  if (!hasLocale(locales, locale) || typeof path !== "string" || !isValidPath(path)) {
    return null;
  }

  const normalized = normalizePath(path);

  return {
    locale,
    path: normalized,
    routePath: normalized === "/" ? `/${locale}` : `/${locale}${normalized}`,
  };
};

export const isSiteRevalidationRequest = (input: unknown): boolean => {
  return typeof input === "object" && input !== null && "scope" in input && input.scope === "site";
};
