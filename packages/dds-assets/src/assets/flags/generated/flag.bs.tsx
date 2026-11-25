import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagBs = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#338af3"
        d="M19.4782 20.8696H62.0095C57.4882 8.684 45.7587 0 32 0C23.1632 0 15.1641 3.58237 9.3736 9.37362L19.4782 20.8696Z"
      />
      <path
        fill="#338af3"
        d="M19.4782 43.1304H62.0095C57.4882 55.316 45.7587 64 32 64C23.1632 64 15.1641 60.4176 9.3736 54.6264L19.4782 43.1304Z"
      />
      <path
        fill="#000"
        d="M9.3725 9.3725C-3.12425 21.8692 -3.12425 42.1306 9.3725 54.6275C14.5366 49.4634 19.5033 44.4967 32 32L9.3725 9.3725Z"
      />
    </Component>
  ),
});

FlagBs.displayName = "Flag.Bs";
