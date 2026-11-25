import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSnow3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M19.2009 42.091L20.1963 41.4275M19.2009 37.0331L26.7778 42.0911M22.9927 42.6802V44.0818M22.9927 35.0153V36.356M23.2025 39.4165L26.7777 37.0331M27.2281 52.0457L28.2236 51.3822M27.2281 46.9878L34.8051 52.0458M31.0199 52.6349V54.0365M31.0199 44.97V46.3107M31.2297 49.3712L34.8049 46.9878M35.2215 42.0774L36.2169 41.4139M35.2215 37.0195L42.7984 42.0775M39.0133 42.6666V44.0682M39.0133 35.0017V36.3424M39.2231 39.4029L42.7983 37.0195M16.6847 31.9531C16.142 26.852 17.7347 20.6592 23.2638 17.0418C30.3927 12.7252 39.1786 15.158 43.3755 25.5351C50.2494 20.9494 57.3782 25.266 58.7804 32.2738C60.2008 39.9381 53.9217 44.3313 47.0081 45.0071M14.9982 45.0254C9.71787 45.0254 5.01807 41.5667 5.01807 35.8417C5.01807 30.8802 8.6615 26.9067 13.211 26.9067"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSnow3.displayName = "Pictogram.Snow3";
