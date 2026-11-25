import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDocument6 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4334 2 2 15.4334 2 32C2 48.5667 15.4334 62 32 62M11 23.6313C19.7097 21.6417 24.4063 24.748 26.1252 27.4955C27.6614 29.9521 27.3839 32.3884 25.7868 34.3983C22.5588 38.4655 18.1532 35.7044 17.4088 33.1667C15.7237 27.4346 21.9903 22.6771 26.4365 23.232C28.6292 23.5027 29.2788 24.5788 29.7932 26.0811C30.409 27.8677 31.1331 28.355 31.4985 27.1775C31.864 25.9999 32.8182 24.6194 34.192 24.5382C35.5725 24.4502 35.3695 30.4123 37.3253 26.9812C38.2186 25.4179 38.9292 24.4705 40.2218 24.193C41.2098 23.9765 41.8189 24.3622 42.6783 25.4856C43.1182 26.0608 43.3415 27.0895 43.125 27.7256C42.631 29.1062 40.7767 29.1062 40.8241 27.685M15.0009 48.7695H48.9996V15"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDocument6.displayName = "Pictogram.Document6";
