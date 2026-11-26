import { ScaffoldError } from "../errors/scaffold.error";
import { scaffoldSchema } from "../scaffold.schema";

import type { ScaffoldIssue } from "../errors/scaffold.error";
import type { ScaffoldData } from "../scaffold.schema";
import type { Locale } from "next-intl";

const rootPath = "(root)";

const toIssuePath = (path: readonly PropertyKey[]): string => {
  return path.length === 0 ? rootPath : path.map((segment) => String(segment)).join(".");
};

export const parseScaffold = (data: unknown, locale: Locale): ScaffoldData => {
  const result = scaffoldSchema.safeParse(data);

  if (!result.success) {
    const issues: ScaffoldIssue[] = result.error.issues.map((issue) => ({
      path: toIssuePath(issue.path),
      message: issue.message,
    }));

    throw new ScaffoldError(locale, issues);
  }

  return result.data;
};

export const findScaffoldError = (data: unknown, locale: Locale): ScaffoldError | null => {
  try {
    parseScaffold(data, locale);
  } catch (error) {
    if (error instanceof ScaffoldError) {
      return error;
    }

    throw error;
  }

  return null;
};
