import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramToast = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M45.4258 41.6619L36.697 45.9324H18.0728C17.5509 45.9324 17.1211 45.484 17.1211 44.9395V32.7687C17.1211 31.637 16.6708 30.548 15.8931 29.758C15.3815 29.2989 15.0642 28.637 15.0233 27.9324C15.0233 25.4982 19.8124 22.9039 26.9244 22.9039C34.0364 22.9039 38.8255 25.4982 38.8255 27.9324C38.7845 28.637 38.4775 29.2989 37.9557 29.758C37.1779 30.548 36.7379 31.637 36.7379 32.7687L36.697 40M15.6987 26.331C17.9704 23.4911 27.5281 18.0676 37.3417 18.0676C44.5048 18.0676 48.9767 21.2705 48.9767 23.6726C48.9767 26.0747 48.0659 26.1922 48.0659 27.9431M48.0659 27.9431V40.2954M48.0659 27.9431L41 31"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramToast.displayName = "Pictogram.Toast";
