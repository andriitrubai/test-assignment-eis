import type { BreadcrumbEllipsisProps, BreadcrumbItemProps, BreadcrumbRootProps } from "./breadcrumb.types";

export { BreadcrumbRoot as Root } from "./breadcrumb-root.part";
export { BreadcrumbItem as Item } from "./breadcrumb-item.part";
export { BreadcrumbEllipsis as Ellipsis } from "./breadcrumb-ellipsis.part";

export declare namespace Root {
  type Props = BreadcrumbRootProps;
}

export declare namespace Item {
  type Props = BreadcrumbItemProps;
}

export declare namespace Ellipsis {
  type Props = BreadcrumbEllipsisProps;
}
