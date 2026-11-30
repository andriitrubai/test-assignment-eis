import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";

import { RoutingLink } from "./routing-link";

import type { Locale } from "next-intl";

const render = (href: string, locale: Locale = "en") =>
  renderToStaticMarkup(
    <NextIntlClientProvider locale={locale} messages={{}}>
      <RoutingLink href={href}>link</RoutingLink>
    </NextIntlClientProvider>,
  );

describe("RoutingLink", () => {
  it("does not repeat the locale prefix of an internal href", () => {
    expect(render("/en")).toContain('href="/en"');
    expect(render("/en/services")).toContain('href="/en/services"');
    expect(render("/en/services")).not.toContain("/en/en");
  });

  it("prefixes an internal href without a locale with the current locale", () => {
    expect(render("/teenused")).toContain('href="/en/teenused"');
    expect(render("/teenused", "et")).toContain('href="/teenused"');
  });

  it("links to another locale from a locale-prefixed href", () => {
    expect(render("/et/teenused")).toContain('href="/et/teenused"');
    expect(render("/et/teenused")).toContain('hrefLang="et"');
    expect(render("/en/services", "et")).toContain('href="/en/services"');
  });

  it("opens external hrefs in a new tab", () => {
    const html = render("https://eis.ee");

    expect(html).toContain('href="https://eis.ee"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });
});
