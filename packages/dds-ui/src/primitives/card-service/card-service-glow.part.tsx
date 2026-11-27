import { useId } from "react";
import { createSVGComponent } from "@eis/dds-utils";
import type { CardServiceGlowProps } from "./card-service.types";

const path =
  "M209.229 -161.781C193.372 -163.566 177.335 -162.226 162.032 -157.835C146.729 -153.445 132.46 -146.091 120.041 -136.193L-6.02885 -35.7242C-18.45 -25.8287 -28.7779 -13.5822 -36.4226 0.315187C-44.0672 14.2126 -48.8785 29.4885 -50.5816 45.2699L-59.771 130.228C-63.217 162.097 -53.8014 194.092 -33.5954 219.174C-13.3894 244.256 15.952 260.372 47.9746 263.975L133.354 273.594C165.376 277.19 197.452 267.98 222.529 247.99L395.893 109.832C420.973 89.845 436.999 60.7148 440.449 28.8478C443.899 -3.01915 434.488 -35.013 414.288 -60.0969L376.136 -107.456C355.924 -132.533 326.583 -148.645 294.561 -152.253L209.229 -161.781Z";

export const CardServiceGlow = createSVGComponent<CardServiceGlowProps>()({
  Render: (Component, props) => {
    const filterId = useId();

    return (
      <Component
        width="343"
        height="362"
        viewBox="0 0 343 362"
        fill="none"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        <defs>
          <filter
            id={filterId}
            x="-250"
            y="-350"
            width="850"
            height="850"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="22.0308" />
            <feGaussianBlur stdDeviation="22.0308" />
          </filter>
        </defs>
        <path d={path} fill="currentColor" filter={`url(#${filterId})`} />
      </Component>
    );
  },
});

CardServiceGlow.displayName = "CardService.Glow";
