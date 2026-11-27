import { AppSettingsError } from "../errors/app-settings.error";
import { appSettingsSchema } from "../schemas/app-settings.schema";

import type { AppSettingsIssue } from "../errors/app-settings.error";
import type { AppSettingsData } from "../schemas/app-settings.schema";
import type { Locale } from "next-intl";

const rootPath = "(root)";

const toIssuePath = (path: readonly PropertyKey[]): string => {
  return path.length === 0 ? rootPath : path.map((segment) => String(segment)).join(".");
};

export const parseAppSettings = (data: unknown, locale: Locale): AppSettingsData => {
  const result = appSettingsSchema.safeParse(data);

  if (!result.success) {
    const issues: AppSettingsIssue[] = result.error.issues.map((issue) => ({
      path: toIssuePath(issue.path),
      message: issue.message,
    }));

    throw new AppSettingsError(locale, issues);
  }

  return result.data;
};

export const findAppSettingsError = (data: unknown, locale: Locale): AppSettingsError | null => {
  try {
    parseAppSettings(data, locale);
  } catch (error) {
    if (error instanceof AppSettingsError) {
      return error;
    }

    throw error;
  }

  return null;
};
