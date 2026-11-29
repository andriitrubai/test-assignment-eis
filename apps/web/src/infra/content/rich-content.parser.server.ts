import "server-only";

import { hasChildren, isTag, isText } from "domhandler";
import { parseDocument } from "htmlparser2";

import type {
  RichContentBlock,
  RichContentInline,
  RichContentLinkKind,
  RichContentList,
  RichContentListItem,
} from "./rich-content.types";

import type { ChildNode, Element } from "domhandler";

type DomNode = ChildNode;

const dropped = new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "template",
  "noscript",
  "svg",
  "math",
  "form",
  "input",
  "button",
  "select",
  "textarea",
  "head",
  "title",
  "meta",
  "link",
]);

const inlineMarks: Record<string, "strong" | "emphasis" | "underline" | "strike"> = {
  strong: "strong",
  b: "strong",
  em: "emphasis",
  i: "emphasis",
  u: "underline",
  s: "strike",
  del: "strike",
  strike: "strike",
};

const headings: Record<string, 2 | 3 | 4> = { h1: 2, h2: 2, h3: 3, h4: 4, h5: 4, h6: 4 };

const blockTags = new Set(["p", "ul", "ol", "blockquote", "div", "section", "article", "li", ...Object.keys(headings)]);

const childrenOf = (node: DomNode): DomNode[] => (hasChildren(node) ? node.children : []);

const isBlock = (node: DomNode): node is Element => isTag(node) && blockTags.has(node.name);

const hasUnderlineStyle = (style: string | undefined): boolean =>
  style !== undefined && /text-decoration(?:-line)?\s*:[^;]*underline/i.test(style);

const toLink = (rawHref: string | undefined): { kind: RichContentLinkKind; href: string } | null => {
  const href = rawHref?.trim() ?? "";

  if (href.startsWith("/") && !href.startsWith("//")) return { kind: "internal", href };
  if (href.startsWith("#") && href.length > 1) return { kind: "anchor", href };
  if (/^https?:\/\/[^\s]+$/i.test(href)) return { kind: "external", href };
  if (/^mailto:[^\s]+$/i.test(href)) return { kind: "mail", href };
  if (/^tel:[+\d\s()-]+$/i.test(href)) return { kind: "phone", href: href.replace(/\s+/g, "") };
  return null;
};

const toInlines = (nodes: DomNode[]): RichContentInline[] => nodes.flatMap(toInline);

const toInline = (node: DomNode): RichContentInline[] => {
  if (isText(node)) return node.data === "" ? [] : [{ type: "text", value: node.data }];
  if (!isTag(node) || dropped.has(node.name)) return [];

  const children = toInlines(node.children);

  if (node.name === "br") return [{ type: "break" }];

  const mark = inlineMarks[node.name];
  if (mark !== undefined) return children.length === 0 ? [] : [{ type: mark, children }];

  if (node.name === "span" && hasUnderlineStyle(node.attribs.style)) {
    return children.length === 0 ? [] : [{ type: "underline", children }];
  }

  if (node.name === "a") {
    const link = toLink(node.attribs.href);
    if (link === null || children.length === 0) return children;
    return [{ type: "link", ...link, newTab: link.kind === "external" || node.attribs.target === "_blank", children }];
  }

  if (isBlock(node)) return [{ type: "break" }, ...children, { type: "break" }];

  return children;
};

const hasContent = (inlines: RichContentInline[]): boolean =>
  inlines.some((inline) => {
    if (inline.type === "text") return inline.value.trim() !== "";
    if (inline.type === "break") return false;
    return hasContent(inline.children);
  });

const trimBreaks = (inlines: RichContentInline[]): RichContentInline[] => {
  const collapsed = inlines.filter((inline, index) => inline.type !== "break" || inlines[index - 1]?.type !== "break");
  let start = 0;
  let end = collapsed.length;
  while (start < end && collapsed[start]?.type === "break") start += 1;
  while (end > start && collapsed[end - 1]?.type === "break") end -= 1;
  return collapsed.slice(start, end);
};

const toListItem = (node: DomNode): RichContentListItem => {
  const inlineNodes: DomNode[] = [];
  const lists: RichContentList[] = [];

  for (const child of childrenOf(node)) {
    if (isTag(child) && (child.name === "ul" || child.name === "ol")) {
      const list = toList(child);
      if (list !== null) lists.push(list);
    } else {
      inlineNodes.push(child);
    }
  }

  return { children: trimBreaks(toInlines(inlineNodes)), lists };
};

const toList = (node: DomNode): RichContentList | null => {
  if (!isTag(node)) return null;

  const items = node.children
    .filter((child) => isTag(child) && child.name === "li")
    .map(toListItem)
    .filter((item) => hasContent(item.children) || item.lists.length > 0);

  return items.length === 0 ? null : { type: "list", ordered: node.name === "ol", items };
};

const toBlocks = (nodes: DomNode[]): RichContentBlock[] => {
  const blocks: RichContentBlock[] = [];
  let pending: DomNode[] = [];

  const flush = () => {
    const children = trimBreaks(toInlines(pending));
    if (hasContent(children)) blocks.push({ type: "paragraph", children });
    pending = [];
  };

  for (const node of nodes) {
    if (!isBlock(node)) {
      pending.push(node);
      continue;
    }

    flush();

    const level = headings[node.name];

    if (node.name === "p") {
      const children = trimBreaks(toInlines(node.children));
      if (hasContent(children)) blocks.push({ type: "paragraph", children });
    } else if (level !== undefined) {
      const children = trimBreaks(toInlines(node.children));
      if (hasContent(children)) blocks.push({ type: "heading", level, children });
    } else if (node.name === "ul" || node.name === "ol") {
      const list = toList(node);
      if (list !== null) blocks.push(list);
    } else if (node.name === "blockquote") {
      const children = trimBreaks(toInlines(node.children));
      if (hasContent(children)) blocks.push({ type: "blockquote", children });
    } else {
      blocks.push(...toBlocks(node.children));
    }
  }

  flush();

  return blocks;
};

export const parseRichContent = (html: string | null | undefined): RichContentBlock[] => {
  if (!html) return [];

  return toBlocks(parseDocument(html, { decodeEntities: true }).children);
};

export const parseRichContentParagraphs = (html: string | null | undefined): RichContentInline[][] =>
  parseRichContent(html).flatMap((block) => (block.type === "paragraph" ? [block.children] : []));
