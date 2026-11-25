import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagVc = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M47.3044 3.89088C42.758 1.41038 37.5438 0 32 0C26.4563 0 21.242 1.41038 16.6957 3.89088L13.913 32L16.6957 60.1091C21.242 62.5896 26.4563 64 32 64C37.5438 64 42.758 62.5896 47.3044 60.1091L50.087 32L47.3044 3.89088Z"
      />
      <path
        fill="#338af3"
        d="M16.6956 60.1089V3.89075C6.74863 9.31825 0 19.8706 0 32C0 44.1294 6.74863 54.6817 16.6956 60.1089Z"
      />
      <path
        fill="#6da544"
        d="M64 32C64 19.8706 57.2514 9.31825 47.3044 3.89075V60.1089C57.2514 54.6817 64 44.1294 64 32Z"
      />
      <path fill="#6da544" d="M25.0435 40.3478L19.4781 32L25.0434 23.6521L30.6089 32L25.0435 40.3478Z" />
      <path fill="#6da544" d="M38.9565 40.3478L33.3913 32L38.9565 23.6521L44.5218 32L38.9565 40.3478Z" />
      <path fill="#6da544" d="M32 51.4782L26.4348 43.1303L32 34.7826L37.5653 43.1303L32 51.4782Z" />
    </Component>
  ),
});

FlagVc.displayName = "Flag.Vc";
