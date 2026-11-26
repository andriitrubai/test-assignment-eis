import type { ComponentProps, ElementType } from "react";

export type DDSUILinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
};

export type DDSUIContextData = {
  link: ElementType<DDSUILinkProps>;
};
