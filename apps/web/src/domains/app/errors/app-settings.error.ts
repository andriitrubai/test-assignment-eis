import type { Locale } from "next-intl";

export type AppSettingsIssue = { path: string; message: string };

const toMessage = (locale: Locale, issues: readonly AppSettingsIssue[]): string => {
  const details = issues.map((issue) => `${issue.path}: ${issue.message}`).join("; ");

  return `The app settings of the locale "${locale}" has invalid data. ${details}`;
};

export class AppSettingsError extends Error {
  readonly locale: Locale;

  readonly issues: readonly AppSettingsIssue[];

  constructor(locale: Locale, issues: readonly AppSettingsIssue[]) {
    super(toMessage(locale, issues));
    this.name = "AppSettingsError";
    this.locale = locale;
    this.issues = issues;
  }
}
