import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagGw = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M32 0C29.1118 0 26.3138 0.385 23.6521 1.10238L20.8696 32L23.6523 62.8976C26.3138 63.615 29.1118 64 32 64C49.673 64 64 49.673 64 32C64 14.327 49.673 0 32 0Z"
      />
      <path
        fill="#6da544"
        d="M20.8696 32L23.6523 62.8976C26.3138 63.615 29.1118 64 32 64C49.673 64 64 49.673 64 32H20.8696Z"
      />
      <path
        fill="#d80027"
        d="M0 32C0 44.1294 6.74875 54.6819 16.6956 60.1091V3.89087C6.74875 9.31812 0 19.8706 0 32Z"
      />
      <path
        fill="#d80027"
        d="M0 32C0 46.7849 10.0276 59.2256 23.6521 62.8976V1.10237C10.0276 4.77437 0 17.2151 0 32Z"
      />
      <path
        fill="#000"
        d="M12.092 23.6521L14.1639 30.0291H20.8696L15.4449 33.9706L17.5166 40.3479L12.092 36.4065L6.66714 40.3479L8.73939 33.9706L3.31464 30.0291H10.02L12.092 23.6521Z"
      />
    </Component>
  ),
});

FlagGw.displayName = "Flag.Gw";
