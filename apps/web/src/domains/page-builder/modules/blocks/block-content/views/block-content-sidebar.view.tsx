import { Detail, Typography } from "@eis/dds-ui";

import { ContentAsset } from "@/infra/content/index.server";

import { BlockContentButtonView } from "./block-content-button.view";
import { blockContentViewStyles as styles } from "./block-content.view.styles";

import type { BlockContentSidebarItemData } from "../block-content.schema";

type BlockContentSidebarViewProps = {
  items: BlockContentSidebarItemData[];
};

export const BlockContentSidebarView = ({ items }: BlockContentSidebarViewProps) => {
  return (
    <aside className={styles.sidebar}>
      {items.map((item) => {
        if (item.type === "keyValue") {
          return <Detail key={`kv-${item.id}`} type="highlight" label={item.title} value={item.value} />;
        }

        if (!item.button && !item.description) return null;

        return (
          <div key={`button-${item.id}`} className={styles.buttonWrap}>
            {item.button && (
              <BlockContentButtonView
                button={item.button}
                iconLeft={item.button.iconLeft ? <ContentAsset name={item.button.iconLeft} /> : undefined}
                iconRight={item.button.iconRight ? <ContentAsset name={item.button.iconRight} /> : undefined}
                className={styles.button}
              />
            )}
            {item.description && (
              <Typography.Text size="sm" color="muted">
                {item.description}
              </Typography.Text>
            )}
          </div>
        );
      })}
    </aside>
  );
};
