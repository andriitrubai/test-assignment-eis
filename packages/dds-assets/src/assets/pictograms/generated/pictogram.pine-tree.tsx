import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPineTree = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37 31C39.8536 31 42.5175 28.7937 42.6602 26.0195C42.664 25.8685 42.7855 25.747 42.9365 25.7433L42.9414 25.7432C45.7592 25.6024 47.9999 23.3087 48 20.5C48 17.6912 45.7592 15.3976 42.9414 15.2568C42.7888 15.253 42.6678 15.1281 42.6598 14.9756C42.5148 12.2036 40.185 10 37.333 10H26.667C23.815 10 21.4852 12.2036 21.3402 14.9756C21.3322 15.1281 21.2112 15.253 21.0586 15.2568C18.2408 15.3976 16 17.6912 16 20.5C16.0001 23.3087 18.2408 25.6024 21.0586 25.7432L21.0635 25.7433C21.2145 25.747 21.336 25.8685 21.3398 26.0195C21.4825 28.7937 23.8134 31 26.667 31H32M37 62C51.1028 59.5464 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M32 15L32 53M32 25L28 21"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPineTree.displayName = "Pictogram.PineTree";
