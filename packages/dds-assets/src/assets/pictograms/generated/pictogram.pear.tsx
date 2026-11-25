import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPear = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M32.1875 21.0082C31.2158 20.9399 27.9993 21.1865 26.4465 26.1678C25.5191 29.1419 23.4952 31.3949 21.7768 33.9583C20.0561 36.5254 19.4871 39.7437 20.5054 42.6573C21.801 46.3651 25.3109 49.0055 29.4623 49H32V51M32 21.0082C32.9567 20.94 36.1238 21.1861 37.6526 26.1567C38.5658 29.1244 40.5585 31.3726 42.2505 33.9304C43.9448 36.492 44.505 39.7034 43.5024 42.6107C42.667 45.0336 40.8967 46.9997 38.6263 48.0667M32 15V21M35.9791 17.8292C34.6793 15.7862 35.2359 13.2384 37.0512 12.0175C40.1845 9.92061 45.8798 11.8953 45.8798 11.8953C45.8798 11.8953 45.0634 17.6665 41.8202 19.5888C40.9881 20.0817 40.0069 20.2152 39.0559 20.0075M42.1497 14.0934L32.3852 20.2438"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPear.displayName = "Pictogram.Pear";
