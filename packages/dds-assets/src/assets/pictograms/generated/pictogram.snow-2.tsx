import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSnow2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M35.2214 47.0918L36.2169 46.4283M35.2214 42.0339L42.7983 47.0919M39.0132 47.681V49.0826M39.0132 40.0161V41.3568M39.223 44.4173L42.7982 42.0339M19.2009 47.1055L20.1963 46.4419M19.2009 42.0476L26.7778 47.1056M22.9927 47.6947V49.0963M22.9927 40.0298V41.3704M23.2025 44.431L26.7777 42.0476M47.0424 44.9833C53.938 44.2932 60.1977 39.9788 58.7804 32.3314C57.3782 25.3236 50.2494 21.007 43.3755 25.5927C39.1786 15.2156 30.3927 12.7828 23.2638 17.0994C17.0031 21.1954 15.7895 28.5934 17.0081 33.9695M17.0081 33.9695C17.1681 34.6755 17.3701 35.3467 17.6081 35.9709L17.0081 33.9695ZM14.9919 44.9454C9.71162 44.9454 5.01807 41.6243 5.01807 35.8993C5.01807 30.9378 8.6615 26.9644 13.211 26.9644"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSnow2.displayName = "Pictogram.Snow2";
