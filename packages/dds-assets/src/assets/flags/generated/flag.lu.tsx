import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagLu = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#d80027" d="M32 0C18.2411 0 6.51173 8.684 1.99036 20.8696H62.0097C57.4882 8.684 45.7589 0 32 0Z" />
      <path
        fill="#338af3"
        d="M32 64C45.7589 64 57.4882 55.316 62.0096 43.1304H1.99036C6.51173 55.316 18.2411 64 32 64Z"
      />
    </Component>
  ),
});

FlagLu.displayName = "Flag.Lu";
