import { Icon } from "@eis/dds-assets";

type BreadcrumbSeparatorProps = {
  className: string;
};

export const BreadcrumbSeparator = ({ className }: BreadcrumbSeparatorProps) => (
  <span className={className} aria-hidden="true">
    <Icon.Divide size="16" />
  </span>
);
