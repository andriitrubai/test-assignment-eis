import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSnowflake = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M14.066 4L11.9999 5L9.93378 4M11.9999 15V22M9.93378 20L11.9999 19L14.066 20M20.9668 7.04L14.6859 10.51C13.973 10.9 14.066 12 14.066 12C14.066 13.1 13.1363 14 11.9999 14C10.8635 14 9.93378 13.1 9.93378 12C9.93378 11.21 10.3987 10.53 11.0805 10.21C11.0805 10.21 11.9999 9.81 11.9999 9V2M20.2024 9.77L18.2809 8.53L18.1569 6.29M9.31395 13.49L3.03296 16.96M3.79742 14.23L5.71891 15.47L5.85321 17.71M9.31395 10.51L3.03296 7.04M3.79742 9.77L5.71891 8.53L5.85321 6.29M14.066 13.49L20.347 16.96M19.5825 14.23L17.6611 15.47L17.5268 17.71"
      />
    </Component>
  ),
});

IconSnowflake.displayName = "Icon.Snowflake";
