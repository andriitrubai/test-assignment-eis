import { Accordion, Alert } from "@eis/dds-ui";

import { RichContent } from "@/infra/content/index.server";

import { blockContentViewStyles as styles } from "./block-content.view.styles";

import type { BlockContentCollapsibleItemData, BlockContentItemData } from "../block-content.schema";

type BlockContentItemsViewProps = {
  items: BlockContentItemData[];
  defaultExpandedIds?: string[];
};

type BlockContentGroup =
  | { kind: "single"; item: Exclude<BlockContentItemData, BlockContentCollapsibleItemData> }
  | { kind: "accordion"; items: BlockContentCollapsibleItemData[] };

const toGroups = (items: BlockContentItemData[]): BlockContentGroup[] =>
  items.reduce<BlockContentGroup[]>((groups, item) => {
    const last = groups.at(-1);

    if (item.type !== "richCollapsible") return [...groups, { kind: "single", item }];
    if (last?.kind === "accordion")
      return [...groups.slice(0, -1), { kind: "accordion", items: [...last.items, item] }];
    return [...groups, { kind: "accordion", items: [item] }];
  }, []);

export const BlockContentItemsView = ({ items, defaultExpandedIds = [] }: BlockContentItemsViewProps) => {
  return toGroups(items).map((group) => {
    if (group.kind === "accordion") {
      return (
        <div key={`accordion-${group.items[0]?.id}`} data-kind="accordion" data-testid="content-accordion">
          <Accordion.Root
            allowsMultipleExpanded
            defaultExpandedKeys={group.items
              .filter((item) => defaultExpandedIds.includes(item.id))
              .map((item) => item.id)}
          >
            {group.items.map((item) => (
              <Accordion.Item
                key={item.id}
                id={item.id}
                heading={item.title}
                size={{ base: "compact", lg: "display" }}
                mobile={{ base: true, lg: false }}
              >
                <RichContent html={item.content} preset="base" color="muted" lists="group" className={styles.panel} />
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      );
    }

    const { item } = group;

    if (item.type === "alert") {
      return (
        <div key={`alert-${item.id}`} data-kind="alert">
          <Alert tone="info">
            <RichContent html={item.content} preset="lg" color="muted" />
          </Alert>
        </div>
      );
    }

    return (
      <div key={`rich-${item.id}`} data-kind="rich" className={styles.rich}>
        <RichContent html={item.content} preset="lg" lists="group" />
      </div>
    );
  });
};
