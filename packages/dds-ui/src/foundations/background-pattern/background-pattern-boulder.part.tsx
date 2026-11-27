import { createSVGComponent } from "@eis/dds-utils";
import type { BackgroundPatternBoulderProps } from "./background-pattern.types";

const boulders = {
  tammispea: {
    width: 320,
    height: 243,
    path: "M379.592 371H193.858C170.352 371 148.76 357.963 137.699 337.093L135.488 332.922C127.711 318.25 125.911 301.108 130.467 285.124L153.018 206.006C157.925 188.79 169.772 174.428 185.685 166.404L248.386 134.788C272.542 122.608 301.708 127.102 321.135 145.999L428.586 250.518C448.038 269.438 453.477 298.664 442.15 323.384L437.391 333.771C426.992 356.465 404.427 371 379.592 371Z",
  },
  tollukivi: {
    width: 380,
    height: 241,
    path: "M367.013 369H254.345C236.814 369 219.915 362.488 206.96 350.741L150.944 299.948C133.478 284.11 125.18 260.606 128.857 237.386L132.279 215.778C137.664 181.771 167.133 156.719 201.75 156.719H276.737C285.949 156.719 295.072 154.919 303.585 151.422L344.901 134.45C375.398 121.923 410.42 127.939 434.923 149.914L489.82 199.146C513.748 220.604 514.106 257.823 490.597 279.732L415.104 350.093C402.07 362.239 384.876 369 367.013 369Z",
  },
} as const;

export const BackgroundPatternBoulder = createSVGComponent<BackgroundPatternBoulderProps>()({
  Render: (Component, { shape, ...props }) => {
    const { width, height, path } = boulders[shape];

    return (
      <Component
        width={width}
        height={height}
        viewBox={`128 128 ${width} ${height}`}
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        <path d={path} />
      </Component>
    );
  },
});

BackgroundPatternBoulder.displayName = "BackgroundPattern.Boulder";
