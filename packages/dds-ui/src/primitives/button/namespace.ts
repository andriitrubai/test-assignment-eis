import type { ButtonLinkProps, ButtonRootProps } from "./button.types";

export { ButtonRoot as Button } from "./button-root.part";
export { ButtonLink } from "./button-link.part";

export declare namespace Button {
  type Props = ButtonRootProps;
}

export declare namespace ButtonLink {
  type Props = ButtonLinkProps;
}
