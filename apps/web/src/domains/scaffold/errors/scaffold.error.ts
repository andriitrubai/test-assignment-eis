import type { Locale } from "next-intl";

export type ScaffoldIssue = { path: string; message: string };

const toMessage = (locale: Locale, issues: readonly ScaffoldIssue[]): string => {
  const details = issues.map((issue) => `${issue.path}: ${issue.message}`).join("; ");

  return `The scaffold of the locale "${locale}" has invalid data. ${details}`;
};

export class ScaffoldError extends Error {
  readonly locale: Locale;

  readonly issues: readonly ScaffoldIssue[];

  constructor(locale: Locale, issues: readonly ScaffoldIssue[]) {
    super(toMessage(locale, issues));
    this.name = "ScaffoldError";
    this.locale = locale;
    this.issues = issues;
  }
}
