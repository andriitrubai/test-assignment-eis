import { Unstyled } from "@storybook/addon-docs/blocks";
import { type ReactNode, useState } from "react";
import { css } from "../../../styled-system/css";
import { codeStyle, mutedStyle, nameStyle } from "../shared";

const toolbarStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3",
  marginBlock: "4",
  fontSize: "sm",
});

const searchStyle = css({
  flexGrow: 1,
  minWidth: "48",
  paddingBlock: "2",
  paddingInline: "3",
  borderWidth: "1px",
  borderColor: "gray.300",
  borderRadius: "md",
  fontSize: "sm",
  color: "gray.900",
  backgroundColor: "white",
});

const groupStyle = css({
  marginBlockStart: "8",
  marginBlockEnd: "2",
  fontSize: "lg",
  fontWeight: "semibold",
  color: "gray.900",
});

const listStyle = css({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(22rem, 1fr))",
  gap: "3",
  marginBlock: "4",
  padding: "0",
  listStyle: "none",
});

const itemStyle = css({
  display: "grid",
  gridTemplateColumns: "6rem minmax(0, 1fr)",
  gap: "3",
  padding: "3",
  borderWidth: "1px",
  borderColor: "gray.200",
  borderRadius: "md",
  backgroundColor: "white",
});

const previewStyle = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "24",
  borderRadius: "md",
  color: "gray.900",
  backgroundColor: "gray.50",
});

const detailsStyle = css({ display: "flex", flexDirection: "column", gap: "1", minWidth: "0", fontSize: "xs" });

const headerStyle = css({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "2" });

const sourceStyle = css({
  margin: "0",
  padding: "2",
  overflowX: "auto",
  borderRadius: "md",
  color: "gray.900",
  backgroundColor: "gray.100",
  whiteSpace: "pre",
});

const copyStyle = css({
  paddingBlock: "0.5",
  paddingInline: "2",
  borderWidth: "1px",
  borderColor: "gray.300",
  borderRadius: "md",
  fontSize: "xs",
  color: "gray.700",
  backgroundColor: "white",
  cursor: "pointer",
  _hover: { backgroundColor: "gray.100" },
});

export type AssetShowcaseItem = {
  name: string;
  preview: ReactNode;
  code: string;
  title?: string;
  keywords?: string;
  group?: string;
};

export type AssetShowcaseProps = {
  items: readonly AssetShowcaseItem[];
  searchLabel?: string;
};

const matches = (item: AssetShowcaseItem, query: string): boolean =>
  [item.name, item.title, item.keywords, item.group].some((value) => value?.toLowerCase().includes(query));

const groupItems = (items: readonly AssetShowcaseItem[]): Map<string, AssetShowcaseItem[]> => {
  const groups = new Map<string, AssetShowcaseItem[]>();
  for (const item of items) {
    const key = item.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return groups;
};

const copy = (code: string): void => {
  void navigator.clipboard.writeText(code);
};

export const AssetShowcase = ({ items, searchLabel = "Search" }: AssetShowcaseProps) => {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const visible = normalized === "" ? items : items.filter((item) => matches(item, normalized));

  return (
    <Unstyled>
      <div className={toolbarStyle}>
        <input
          className={searchStyle}
          type="search"
          aria-label={searchLabel}
          placeholder={searchLabel}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span className={mutedStyle} aria-live="polite">
          {visible.length} of {items.length}
        </span>
      </div>
      {[...groupItems(visible)].map(([group, groupedItems]) => (
        <section key={group}>
          {group === "" ? null : <h3 className={groupStyle}>{group}</h3>}
          <ul className={listStyle}>
            {groupedItems.map((item) => (
              <li key={item.name} className={itemStyle}>
                <div className={previewStyle}>{item.preview}</div>
                <div className={detailsStyle}>
                  <div className={headerStyle}>
                    <span className={nameStyle}>{item.name}</span>
                    <button className={copyStyle} type="button" onClick={() => copy(item.code)}>
                      Copy
                    </button>
                  </div>
                  {item.title === undefined ? null : <span>{item.title}</span>}
                  {item.keywords ? <span className={mutedStyle}>{item.keywords}</span> : null}
                  <pre className={sourceStyle}>
                    <code className={codeStyle}>{item.code}</code>
                  </pre>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Unstyled>
  );
};
