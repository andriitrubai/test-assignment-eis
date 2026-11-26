const paragraph = /<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi;

const onlyParagraphs = /^\s*(?:<p(?:\s[^>]*)?>[\s\S]*?<\/p>\s*)+$/i;

export const toHtmlParagraphs = (html: string | null): string[] => {
  if (html === null) {
    return [];
  }

  if (!onlyParagraphs.test(html)) {
    return [html];
  }

  return [...html.matchAll(paragraph)].map((match) => match[1] ?? "").filter((content) => content.trim() !== "");
};
