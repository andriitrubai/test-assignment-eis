import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramEgg = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.0007 60.5617C50.6324 58.1936 61 46.307 61 32C61 15.9856 48.0159 3 32.0033 3C15.9906 3 3 15.979 3 32C3 48.021 15.9841 61 31.9967 61M20 27.9964C20 21.3695 25.3702 10.9941 31.9964 10.9941C38.6225 10.9941 43.9928 21.3695 43.9928 27.9964M40 53L39.9958 50.9976L33.9976 49.9967V48.2238C33.9976 46.9024 34.8676 45.7445 36.13 45.3585C41.8404 43.5987 45.994 38.2868 45.994 31.9935H17.998C17.998 38.2868 22.1517 43.5922 27.862 45.3585C29.1245 45.751 29.9944 46.9024 29.9944 48.2238V49.9967L23.9962 50.9976V53"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramEgg.displayName = "Pictogram.Egg";
