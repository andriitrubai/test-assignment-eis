import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPlanet = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1722 61.5446C51.275 59.0911 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M23.2303 42.862C20.4269 40.1423 18.674 36.2297 18.674 31.8838C18.674 23.6608 24.9498 17 32.6975 17C34.3768 17 35.9825 17.3124 37.4745 17.8876M41.4224 21.1379C44.4561 23.8278 46.38 27.8416 46.38 32.3177C46.38 40.4224 40.0703 47 32.2808 47C30.256 47 28.3321 46.5587 26.5899 45.7531M49.6222 27.8621C52.3706 28.8006 54 29.9686 54 31.2312C54 34.3437 44.1452 36.8621 32 36.8621C19.8483 36.8621 10 34.3437 10 31.2312C10 30.0632 11.3807 28.9829 13.7561 28.0849"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPlanet.displayName = "Pictogram.Planet";
