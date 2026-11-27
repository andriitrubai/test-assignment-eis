"use client";

import { Link } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { useContentLinkPress } from "@/infra/content/index.client";

import type { ReactNode } from "react";
import type { BlockContactFormLink } from "../block-contact-form.schema";

type BlockContactFormLinksViewProps = {
  links: Array<BlockContactFormLink & { iconLeftNode?: ReactNode; iconRightNode?: ReactNode }>;
  className?: string;
};

export const BlockContactFormLinksView = ({ links, className }: BlockContactFormLinksViewProps) => {
  const toPress = useContentLinkPress();

  return (
    <div className={className}>
      {links.map((item, index) => {
        const href = toContentLinkHref(item.link) ?? undefined;
        const icon = item.iconLeftNode ?? item.iconRightNode;
        const iconPosition = item.iconLeftNode ? "start" : "end";
        const key = `${index}-${item.label}`;

        return icon ? (
          <Link
            key={key}
            size={{ base: "sm", lg: "md" }}
            href={href}
            onPress={href ? undefined : toPress(item.link)}
            icon={icon}
            iconPosition={iconPosition}
          >
            {item.label}
          </Link>
        ) : (
          <Link key={key} size={{ base: "sm", lg: "md" }} href={href} onPress={href ? undefined : toPress(item.link)}>
            {item.label}
          </Link>
        );
      })}
    </div>
  );
};
