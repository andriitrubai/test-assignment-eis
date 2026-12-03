import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";

vi.mock("server-only", () => ({}));

const { RichContent } = await import("./rich-content.server");

const render = (html: string | null, locale: "et" | "en" = "et") =>
  renderToStaticMarkup(
    <NextIntlClientProvider locale={locale} messages={{ app: { link: { newTab: "avaneb uues aknas" } } }}>
      <RichContent html={html} preset="lg" color="muted" />
    </NextIntlClientProvider>,
  );

describe("RichContent", () => {
  it("renders nothing for empty content", () => {
    expect(render(null)).toBe("");
    expect(render("<p>&nbsp;</p>")).toBe("");
  });

  it("renders the blocks with the preset and colour of the root", () => {
    const html = render(
      "<h3>Title</h3><p>Text <strong>bold</strong></p><ol><li>One</li></ol><blockquote>Quote</blockquote>",
    );

    expect(html).toContain("rich-text__root--preset_lg");
    expect(html).toContain("rich-text__root--color_muted");
    expect(html).toMatch(/<h3[^>]*data-rich-text-heading/);
    expect(html).toMatch(/<p[^>]*>Text <strong[^>]*>bold<\/strong><\/p>/);
    expect(html).toMatch(/<ol[^>]*data-ordered="true"/);
    expect(html).toMatch(/<blockquote[^>]*>Quote<\/blockquote>/);
  });

  it("renders internal links through next-intl and keeps the locale of the href", () => {
    const html = render('<p><a href="/teenused">a</a> <a href="/en/services">b</a></p>', "en");

    expect(html).toContain('href="/en/teenused"');
    expect(html).toContain('href="/en/services"');
    expect(html).not.toContain("/en/en/");
  });

  it("keeps internal asset links free of the locale prefix", () => {
    const html = render('<p><a href="/api/assets/0470453d-bf2b-4530-8612-2ec2755049aa">a</a></p>', "en");

    expect(html).toContain('href="/api/assets/0470453d-bf2b-4530-8612-2ec2755049aa"');
  });

  it("opens new-tab links safely and marks external ones", () => {
    const html = render('<p><a href="https://eis.ee" target="_blank">e</a> <a href="mailto:info@eis.ee">m</a></p>');

    expect(html).toMatch(/<a[^>]*href="https:\/\/eis.ee"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
    expect(html).toContain("rich-text__linkIcon");
    expect(html).toContain(" (avaneb uues aknas)</span>");
    expect(html).toMatch(/<a[^>]*href="mailto:info@eis.ee"[^>]*>m<\/a>/);
  });

  it("drops hostile markup", () => {
    const html = render('<p onclick="x()">Safe<script>alert(1)</script><a href="javascript:alert(1)">j</a></p>');

    expect(html).not.toMatch(/script|onclick|javascript:/);
    expect(html).toContain("Safej");
  });
});
