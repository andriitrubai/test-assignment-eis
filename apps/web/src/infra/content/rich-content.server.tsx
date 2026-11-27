import "server-only";

import { hasLocale } from "next-intl";
import { RichText } from "@eis/dds-ui";

import { Link, routing } from "@/infra/routing";

import { parseRichContent } from "./rich-content.parser.server";

import { Fragment } from "react";

import type { ReactNode } from "react";
import type { RichContentBlock, RichContentInline, RichContentList } from "./rich-content.types";

type RichContentProps = {
  html: string | null | undefined;
  preset?: RichText.Root.Props["preset"];
  color?: RichText.Root.Props["color"];
  lists?: RichText.Root.Props["lists"];
  className?: string;
};

type RichContentLinkNode = Extract<RichContentInline, { type: "link" }>;

export type RichContentLinkProps = Omit<RichContentLinkNode, "type" | "children"> & {
  rel?: string;
  target?: string;
  children: ReactNode;
};

type RichContentLinkRenderer = (props: RichContentLinkProps) => ReactNode;

const toLocalizedHref = (href: string) => {
  const [, segment = "", ...rest] = href.split("/");

  return hasLocale(routing.locales, segment) ? { locale: segment, href: `/${rest.join("/")}` } : { href };
};

const DefaultLink: RichContentLinkRenderer = ({ kind, href, newTab, children, ...target }) => {
  if (kind === "internal") {
    return (
      <RichText.Link component={Link} {...toLocalizedHref(href)} {...target}>
        {children}
      </RichText.Link>
    );
  }

  return (
    <RichText.Link href={href} external={kind === "external" && newTab} {...target}>
      {children}
    </RichText.Link>
  );
};

const createInlineRenderer = (renderLink: RichContentLinkRenderer) => {
  const renderInline = (node: RichContentInline, key: number): ReactNode => {
    if (node.type === "text") return node.value;
    if (node.type === "break") return <br key={key} />;

    const children = node.children.map(renderInline);

    if (node.type === "link") {
      const target = node.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
      return (
        <Fragment key={key}>
          {renderLink({ kind: node.kind, href: node.href, newTab: node.newTab, ...target, children })}
        </Fragment>
      );
    }
    if (node.type === "strong") return <RichText.Strong key={key}>{children}</RichText.Strong>;
    if (node.type === "emphasis") return <RichText.Emphasis key={key}>{children}</RichText.Emphasis>;
    if (node.type === "underline") return <RichText.Underline key={key}>{children}</RichText.Underline>;
    return <RichText.Strike key={key}>{children}</RichText.Strike>;
  };

  return renderInline;
};

const renderInline = createInlineRenderer(DefaultLink);

export const RichContentInlines = ({
  nodes,
  link = DefaultLink,
}: {
  nodes: RichContentInline[];
  link?: RichContentLinkRenderer;
}) => <>{nodes.map(createInlineRenderer(link))}</>;

const renderList = (list: RichContentList, key: number): ReactNode => (
  <RichText.List key={key} component={list.ordered ? "ol" : "ul"}>
    {list.items.map((item, index) => (
      <RichText.ListItem key={index}>
        {item.children.length > 0 && <span>{item.children.map(renderInline)}</span>}
        {item.lists.map(renderList)}
      </RichText.ListItem>
    ))}
  </RichText.List>
);

const renderBlock = (block: RichContentBlock, key: number): ReactNode => {
  if (block.type === "list") return renderList(block, key);

  const children = block.children.map(renderInline);

  if (block.type === "heading") {
    return (
      <RichText.Heading key={key} component={`h${block.level}`}>
        {children}
      </RichText.Heading>
    );
  }
  if (block.type === "blockquote") return <RichText.Blockquote key={key}>{children}</RichText.Blockquote>;
  return <RichText.Paragraph key={key}>{children}</RichText.Paragraph>;
};

export const RichContent = ({ html, preset, color, lists, className }: RichContentProps) => {
  const blocks = parseRichContent(html);

  if (blocks.length === 0) return null;

  return (
    <RichText.Root preset={preset} color={color} lists={lists} className={className}>
      {blocks.map(renderBlock)}
    </RichText.Root>
  );
};
