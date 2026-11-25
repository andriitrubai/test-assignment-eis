import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagJp = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M32 45.913C39.6839 45.913 45.913 39.6839 45.913 32C45.913 24.3161 39.6839 18.087 32 18.087C24.3161 18.087 18.087 24.3161 18.087 32C18.087 39.6839 24.3161 45.913 32 45.913Z"
      />
    </Component>
  ),
});

FlagJp.displayName = "Flag.Jp";
