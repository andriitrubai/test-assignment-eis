import type { Page } from "@playwright/test";

export interface PageProblems {
  readonly consoleErrors: string[];
  readonly pageErrors: string[];
}

export const watchPageProblems = async (page: Page): Promise<PageProblems> => {
  const problems: PageProblems = { consoleErrors: [], pageErrors: [] };

  page.on("console", (entry) => {
    if (entry.type() === "error" || /hydrat/i.test(entry.text())) {
      problems.consoleErrors.push(entry.text().slice(0, 200));
    }
  });
  page.on("pageerror", (error) => {
    problems.pageErrors.push(error.message.slice(0, 200));
  });

  await page.addInitScript(() => {
    const violations: string[] = [];

    Object.defineProperty(window, "__cspViolations", { value: violations });
    document.addEventListener("securitypolicyviolation", (event) => {
      violations.push(`${event.effectiveDirective} ${event.blockedURI}`);
    });
  });

  return problems;
};

export const readCspViolations = (page: Page): Promise<string[]> =>
  page.evaluate(() => (window as unknown as { __cspViolations?: string[] }).__cspViolations ?? []);

export const loadLazyContent = async (page: Page) => {
  await page.evaluate(async () => {
    const step = window.innerHeight;

    for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
      window.scrollTo(0, top);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }

    window.scrollTo(0, 0);
  });
};

export const isInternalHref = (href: string): boolean => href.startsWith("/") && !href.startsWith("//");
