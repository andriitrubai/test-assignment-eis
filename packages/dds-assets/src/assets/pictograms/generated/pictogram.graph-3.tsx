import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGraph3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M18 49H25V45.0022C25 45.0022 22.3701 43 18 43C13.6299 43 11 45.0022 11 45.0022M30.9681 32.9262V28.7917C30.9681 28.7917 28.2479 26.7211 23.7277 26.7211C22.1037 26.7211 20.7098 26.9173 19.5865 27.276M19.5865 19.1344C19.5865 16.8473 21.4406 15 23.721 15C26.0081 15 27.8554 16.8541 27.8554 19.1344C27.8554 21.4216 26.0013 23.2689 23.721 23.2689C22.7872 23.2689 21.9278 22.9576 21.2376 22.4433M14 35.1344C14 32.8473 15.8541 31 18.1344 31C20.4148 31 22.2689 32.8541 22.2689 35.1344C22.2689 37.4216 20.4148 39.2689 18.1344 39.2689C17.2006 39.2689 16.3413 38.9576 15.6511 38.4433M35 43H49M35 47H45.3473M39 25H53M39 29H49.3406"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGraph3.displayName = "Pictogram.Graph3";
