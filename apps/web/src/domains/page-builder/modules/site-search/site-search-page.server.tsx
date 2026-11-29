import { CardMinimal, Container, EmptyState, Section, Stack, Tag, Typography } from "@eis/dds-ui";
import { css } from "@eis/dds-core/css";
import { getTranslations } from "next-intl/server";

import { Link } from "@/infra/routing";

import { siteSearchQueryMaxLength, toSiteSearchHref } from "../../lib/site-search";
import { searchSite } from "../../services/site-search.service.server";

import { SiteSearchFormView } from "./site-search-form.view";

import type { SiteSearchResponse } from "../../lib/site-search";
import type { Locale } from "next-intl";

type SiteSearchPageProps = {
  locale: Locale;
  query: string;
};

const loadResults = async (locale: Locale, query: string): Promise<SiteSearchResponse> => {
  try {
    const outcome = await searchSite(locale, query.slice(0, siteSearchQueryMaxLength));

    return outcome.ok ? outcome.data : { popular: [], results: [] };
  } catch {
    return { popular: [], results: [] };
  }
};

export const SiteSearchPage = async ({ locale, query }: SiteSearchPageProps) => {
  const t = await getTranslations({ locale, namespace: "pageBuilder.siteSearch" });
  const search = query.trim();
  const { popular, results } = await loadResults(locale, search);
  const labelId = "site-search-label";

  return (
    <Section paddingY="lg">
      <Container>
        <Stack direction="column" gap="8">
          <Typography.Heading component="h1" size="xl">
            {t("title")}
          </Typography.Heading>
          <Stack direction="column" gap="3">
            <Typography.Text id={labelId} size="sm" weight="bold">
              {t("label")}
            </Typography.Text>
            <SiteSearchFormView
              labelId={labelId}
              defaultValue={search}
              submitLabel={t("submit")}
              clearLabel={t("clear")}
              testId="site-search-form"
            />
          </Stack>
          {search !== "" && (
            <Typography.Text
              role="status"
              data-testid="site-search-status"
              className={results.length === 0 ? css({ srOnly: true }) : undefined}
            >
              {results.length === 0 ? t("empty") : t("count", { count: results.length })}
            </Typography.Text>
          )}
          {search !== "" && results.length === 0 && (
            <EmptyState.Root
              illustration={<EmptyState.Files />}
              title={t("emptyTitle", { query: search })}
              description={t("emptyDescription")}
              data-testid="site-search-empty"
            />
          )}
          {results.length > 0 && (
            <Stack component="ul" direction="column" gap="4" data-testid="site-search-results">
              {results.map((result) => (
                <li key={result.href}>
                  <CardMinimal
                    href={result.href}
                    headline={result.title}
                    headlineLevel="h2"
                    description={result.description === "" ? undefined : result.description}
                  />
                </li>
              ))}
            </Stack>
          )}
          {popular.length > 0 && (
            <Stack direction="row" gap="2" align="center" wrap data-testid="site-search-popular">
              <Typography.Text component="span" size="sm" color="muted">
                {t("popular")}
              </Typography.Text>
              {popular.map((item) => (
                <Tag key={item} component={Link} href={toSiteSearchHref(locale, item)}>
                  {item}
                </Tag>
              ))}
            </Stack>
          )}
        </Stack>
      </Container>
    </Section>
  );
};
