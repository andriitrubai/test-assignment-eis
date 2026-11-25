import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagBd = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#496e2d"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M25.0435 45.913C32.7274 45.913 38.9565 39.6839 38.9565 32C38.9565 24.316 32.7274 18.087 25.0435 18.087C17.3596 18.087 11.1305 24.316 11.1305 32C11.1305 39.6839 17.3596 45.913 25.0435 45.913Z"
      />
    </Component>
  ),
});

FlagBd.displayName = "Flag.Bd";
