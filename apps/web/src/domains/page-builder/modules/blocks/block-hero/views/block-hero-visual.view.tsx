import Image from "next/image";
import { cx } from "@eis/dds-core/css";

import { blockHeroBlobPaths, blockHeroBlobs, blockHeroMobileBlobScale } from "../lib/block-hero-blobs";

import { blockHeroVisualViewStyles as styles } from "./block-hero-visual.view.styles";

import type { ContentImage } from "@/infra/content";

type BlockHeroVisualViewProps = {
  image: ContentImage | null;
};

type Breakpoint = "desktop" | "mobile";

const toTransform = (breakpoint: Breakpoint, [fromX, fromY, toX, toY]: readonly number[]) => {
  const scale = breakpoint === "desktop" ? 1 : blockHeroMobileBlobScale;

  return `translate(${toX} ${toY}) scale(${scale}) translate(${-(fromX ?? 0)} ${-(fromY ?? 0)})`;
};

const BlobsView = ({ breakpoint }: { breakpoint: Breakpoint }) => (
  <svg
    className={cx(styles.blobs, breakpoint === "desktop" ? styles.blobsDesktop : styles.blobsMobile)}
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      {[16, 32].map((blur) => (
        <filter
          key={blur}
          id={`block-hero-blur-${breakpoint}-${blur}`}
          x="-1000"
          y="-1000"
          width="3000"
          height="3000"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      ))}
    </defs>
    {blockHeroBlobs.map(({ shape, blur, ...positions }) => (
      <g key={shape} filter={`url(#block-hero-blur-${breakpoint}-${blur})`}>
        <path
          className={styles[shape]}
          d={blockHeroBlobPaths[shape]}
          transform={toTransform(breakpoint, positions[breakpoint])}
        />
      </g>
    ))}
  </svg>
);

export const BlockHeroVisualView = ({ image }: BlockHeroVisualViewProps) => {
  return (
    <div className={styles.root} aria-hidden="true">
      <BlobsView breakpoint="desktop" />
      <BlobsView breakpoint="mobile" />
      <div className={styles.mask}>
        {image && (
          <Image
            className={styles.image}
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 1280px) 1162px, 531px"
            priority
          />
        )}
      </div>
    </div>
  );
};
