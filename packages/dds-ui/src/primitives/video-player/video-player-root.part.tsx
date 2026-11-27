"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { videoPlayer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useDDSUIContext } from "../../providers";
import type { VideoPlayerProps } from "./video-player.types";

export const VideoPlayerRoot = createComponent<VideoPlayerProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { mobile, image, playLabel, className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("VideoPlayer");
    const styles = videoPlayer({ mobile });

    const content = (
      <>
        <span className={styles.media}>{image}</span>
        <span className={styles.play} data-color-mode="dark" aria-hidden="true">
          <span className={styles.button}>
            <Icon.Play />
          </span>
        </span>
      </>
    );

    if (props.href === undefined) {
      return (
        <div
          role="img"
          aria-label={playLabel}
          className={cx(styles.root, typeof className === "string" ? className : undefined)}
        >
          {content}
        </div>
      );
    }

    return (
      <Component
        aria-label={playLabel}
        className={composeRenderProps(className, (value) => cx(styles.root, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      >
        {content}
      </Component>
    );
  },
});

VideoPlayerRoot.displayName = "VideoPlayer";
