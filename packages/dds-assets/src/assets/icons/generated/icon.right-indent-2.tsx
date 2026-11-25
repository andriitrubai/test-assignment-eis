import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconRightIndent2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 9.99995H3M12 4.74995L3 4.74995M21 15.5H3M21 20.75H3M19.72 3.70995L15.8533 6.60995C15.5638 6.82707 15.4191 6.93563 15.3673 7.06872C15.322 7.18529 15.322 7.31462 15.3673 7.43119C15.4191 7.56427 15.5638 7.67283 15.8533 7.88995L19.72 10.79C20.132 11.0989 20.338 11.2534 20.5104 11.2498C20.6604 11.2467 20.8012 11.1764 20.8937 11.0582C21 10.9224 21 10.6649 21 10.15V4.34995C21 3.83498 21 3.57749 20.8937 3.4417C20.8012 3.32354 20.6604 3.25318 20.5104 3.25006C20.338 3.24648 20.132 3.40097 19.72 3.70995Z"
      />
    </Component>
  ),
});

IconRightIndent2.displayName = "Icon.RightIndent2";
