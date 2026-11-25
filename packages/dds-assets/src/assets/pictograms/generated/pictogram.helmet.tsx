import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHelmet = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M31.994 32.9126C31.1836 36.2219 30.7303 37.4886 28.883 40.3336C24.5702 42.3365 20.9511 42.7941 17.7851 42.7808C16.2399 42.7742 16.7962 40.4928 14.5848 40.9106C12.3735 41.3284 13.3693 46.5941 14.8389 48.5903C14.8389 48.5903 24.2543 49.5121 33.1478 48.5903C42.0412 47.6685 49.1765 45.029 49.1765 45.029C56.8476 33.914 52.4043 18.0772 40.9424 15.829C35.984 14.8541 32.0078 14.6618 28.8556 15.6698M25.5935 18.8333L24.0963 17.0693L11 25.1203L12.2018 27.5144C12.2018 27.5144 16.8717 26.7451 20.0445 26.5064C28.1893 25.8963 32.9143 28.927 32.9143 28.927L36.8356 28.0914L37.385 26.2411L33.1477 21.9172L26.754 22.7726"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHelmet.displayName = "Pictogram.Helmet";
