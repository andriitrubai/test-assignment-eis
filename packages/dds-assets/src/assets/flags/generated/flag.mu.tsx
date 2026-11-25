import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagMu = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#d80027"
        d="M3.89087 16.6956L32 19.4783L60.1091 16.6956C54.6817 6.74863 44.1294 0 32 0C19.8706 0 9.31824 6.74863 3.89087 16.6956Z"
      />
      <path
        fill="#ffda44"
        d="M3.89088 47.3044L32 50.087L60.1091 47.3044C62.5896 42.758 64 37.5438 64 32L32 29.2174L0 32C0 37.5438 1.41038 42.758 3.89088 47.3044Z"
      />
      <path
        fill="#0052b4"
        d="M3.89088 16.6956C1.41038 21.242 0 26.4562 0 32H64C64 26.4562 62.5896 21.242 60.1091 16.6956H32H3.89088Z"
      />
      <path
        fill="#6da544"
        d="M32 64C44.1294 64 54.6817 57.2514 60.1091 47.3044H3.89087C9.31824 57.2514 19.8706 64 32 64Z"
      />
    </Component>
  ),
});

FlagMu.displayName = "Flag.Mu";
