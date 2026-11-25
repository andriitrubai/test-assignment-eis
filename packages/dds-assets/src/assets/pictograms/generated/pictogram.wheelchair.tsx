import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramWheelchair = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M45 49H41V37.3333L37 35M20.4486 16.8397C19.4352 14.8768 20.1953 12.4616 22.1587 11.4485C24.1222 10.4354 26.538 11.1952 27.5514 13.1581C28.5648 15.121 27.8047 17.5362 25.8413 18.5493C24.8731 19.0558 23.7874 19.1192 22.8192 18.8207M34.6302 45.699C35.9174 41.1055 33.772 36.1187 29.3203 33.9828C24.3412 31.5966 18.3698 33.7057 15.983 38.6836C13.5963 43.6614 15.7059 49.6312 20.6851 52.0174C24.663 53.9209 29.2756 52.9647 32.1808 49.9619M19 31V25C19 23.8954 19.8954 23 21 23H26C26.6295 23 27.2223 23.2964 27.6 23.8L32.4 30.2C32.7777 30.7036 33.3705 31 34 31H41"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramWheelchair.displayName = "Pictogram.Wheelchair";
