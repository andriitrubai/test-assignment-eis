export type RichContentLinkKind = "internal" | "external" | "anchor" | "mail" | "phone";

export type RichContentInline =
  | { type: "text"; value: string }
  | { type: "break" }
  | { type: "strong" | "emphasis" | "underline" | "strike"; children: RichContentInline[] }
  | { type: "link"; kind: RichContentLinkKind; href: string; newTab: boolean; children: RichContentInline[] };

export type RichContentListItem = {
  children: RichContentInline[];
  lists: RichContentList[];
};

export type RichContentList = { type: "list"; ordered: boolean; items: RichContentListItem[] };

export type RichContentBlock =
  | { type: "paragraph"; children: RichContentInline[] }
  | { type: "heading"; level: 2 | 3 | 4; children: RichContentInline[] }
  | RichContentList
  | { type: "blockquote"; children: RichContentInline[] };
