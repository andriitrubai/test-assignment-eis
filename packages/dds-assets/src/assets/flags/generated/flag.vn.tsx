import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagVn = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#d80027"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#ffda44"
        d="M32 16.6957L35.4535 27.3243H46.6291L37.5877 33.8931L41.0412 44.5218L32 37.9529L22.9587 44.5218L26.4122 33.8931L17.371 27.3243H28.5465L32 16.6957Z"
      />
    </Component>
  ),
});

FlagVn.displayName = "Flag.Vn";
