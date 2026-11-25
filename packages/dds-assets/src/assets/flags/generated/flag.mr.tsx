import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagMr = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#496e2d"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#ffda44"
        d="M32 36.9689C26.6718 36.9689 22.2205 33.2241 21.1284 28.2235C20.9606 28.9922 20.8696 29.7894 20.8696 30.6086C20.8696 36.756 25.8528 41.739 32 41.739C38.1473 41.739 43.1304 36.7559 43.1304 30.6086C43.1304 29.7894 43.0394 28.9922 42.8716 28.2234C41.7795 33.2242 37.3283 36.9689 32 36.9689Z"
      />
      <path
        fill="#ffda44"
        d="M31.9999 22.2609L33.0359 25.4495H36.3888L33.6764 27.4201L34.7124 30.6087L31.9999 28.638L29.2875 30.6087L30.3236 27.4201L27.6113 25.4495H30.9639L31.9999 22.2609Z"
      />
    </Component>
  ),
});

FlagMr.displayName = "Flag.Mr";
