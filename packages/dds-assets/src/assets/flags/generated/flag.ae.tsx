import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagAe = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#000"
        d="M18.087 43.1304L20.8696 62.0099C24.3361 63.2962 28.0858 64 32 64C45.7588 64 57.4883 55.316 62.0095 43.1304H18.087Z"
      />
      <path
        fill="#6da544"
        d="M18.087 20.8696L20.8696 1.99012C24.3361 0.70375 28.0858 0 32 0C45.7588 0 57.4883 8.684 62.0095 20.8696H18.087Z"
      />
      <path
        fill="#a2001d"
        d="M0 32C0 45.7589 8.68412 57.4882 20.8696 62.0096V1.99036C8.68412 6.51173 0 18.2411 0 32Z"
      />
    </Component>
  ),
});

FlagAe.displayName = "Flag.Ae";
