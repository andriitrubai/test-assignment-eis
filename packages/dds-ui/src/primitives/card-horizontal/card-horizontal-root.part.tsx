"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { cardHorizontal } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { CardActionCue } from "../card-action-cue";
import type { CardHorizontalRootProps } from "./card-horizontal.types";

export const CardHorizontalRoot = createComponent<CardHorizontalRootProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { layout, headline, description, image, headlineLevel = "h3", className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("CardHorizontal");
    const isLink = props.href !== undefined;
    const styles = cardHorizontal({ layout, interactive: isLink });

    const renderContent = (isHovered: boolean) => (
      <>
        <div className={styles.image}>{image}</div>
        <div className={styles.content}>
          <CardActionCue isHovered={isHovered} />
          <div className={styles.text}>
            <Typography.Heading
              component={headlineLevel}
              size="sm"
              color="main"
              lineClamp="2"
              className={styles.headline}
            >
              {headline}
            </Typography.Heading>
            {description && (
              <Typography.Text size="base" color="muted" lineClamp="3" className={styles.description}>
                {description}
              </Typography.Text>
            )}
          </div>
        </div>
      </>
    );

    if (!isLink) {
      return (
        <div className={cx(styles.root, typeof className === "string" ? className : undefined)}>
          {renderContent(false)}
        </div>
      );
    }

    return (
      <Component
        className={composeRenderProps(className, (value) => cx(styles.root, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      >
        {({ isHovered }) => renderContent(isHovered)}
      </Component>
    );
  },
});

CardHorizontalRoot.displayName = "CardHorizontal";
