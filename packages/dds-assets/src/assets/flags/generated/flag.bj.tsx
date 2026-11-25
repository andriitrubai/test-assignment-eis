import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagBj = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#d80027"
        d="M20.8696 29.2173L23.6523 62.8976C26.3139 63.615 29.1116 64 32 64C49.673 64 64 49.673 64 32L20.8696 29.2173Z"
      />
      <path
        fill="#ffda44"
        d="M20.8696 32L23.6521 1.10238C26.3139 0.385 29.1116 0 32 0C49.673 0 64 14.327 64 32H20.8696Z"
      />
      <path
        fill="#6da544"
        d="M0 32C0 46.7849 10.0276 59.2256 23.6521 62.8976V1.10236C10.0276 4.77436 0 17.2151 0 32Z"
      />
    </Component>
  ),
});

FlagBj.displayName = "Flag.Bj";
