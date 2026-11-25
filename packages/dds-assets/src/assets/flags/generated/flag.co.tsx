import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagCo = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path fill="#ffda44" d="M0 32C0 14.327 14.327 0 32 0C49.673 0 64 14.327 64 32L32 34.7826L0 32Z" />
      <path
        fill="#d80027"
        d="M4.28201 48C9.81514 57.5645 20.1556 64 32 64C43.8444 64 54.1849 57.5645 59.718 48L32 45.913L4.28201 48Z"
      />
      <path
        fill="#0052b4"
        d="M59.718 48C62.4408 43.2933 64 37.8289 64 32H0C0 37.8289 1.55925 43.2933 4.282 48H59.718Z"
      />
    </Component>
  ),
});

FlagCo.displayName = "Flag.Co";
