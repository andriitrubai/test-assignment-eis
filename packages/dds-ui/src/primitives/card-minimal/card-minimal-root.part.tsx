"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { cardMinimal } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { CardActionCue } from "../card-action-cue";
import type { CardMinimalProps } from "./card-minimal.types";

export const CardMinimalRoot = createComponent<CardMinimalProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { layout, headline, description, headlineLevel = "h3", className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("CardMinimal");
    const isLink = props.href !== undefined;
    const styles = cardMinimal({ layout, interactive: isLink });

    const renderContent = (isHovered: boolean) => (
      <>
        <CardActionCue className={styles.cue} isHovered={isHovered} icon={<Icon.LinkExternal size="20" />} />
        <div className={styles.text}>
          <Typography.Heading
            component={headlineLevel}
            size="sm"
            color="main"
            lineClamp="3"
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

CardMinimalRoot.displayName = "CardMinimal";
