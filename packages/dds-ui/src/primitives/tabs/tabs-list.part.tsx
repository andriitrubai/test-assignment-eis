"use client";

import { useCallback, useContext, useEffect, useRef, type Ref } from "react";
import { TabList, TabListStateContext, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { tabs } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { TabsListProps } from "./tabs.types";

const markRows = (list: HTMLElement) => {
  const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > [role=tab]"));

  items.forEach((item, index) => {
    const previous = items[index - 1];
    const next = items[index + 1];
    item.toggleAttribute("data-row-start", !previous || previous.offsetTop !== item.offsetTop);
    item.toggleAttribute("data-row-end", !next || next.offsetTop !== item.offsetTop);
  });
};

const scrollToSelected = (list: HTMLElement, behavior: ScrollBehavior) => {
  const selected = list.querySelector<HTMLElement>(":scope > [data-selected]");
  if (!selected || list.scrollWidth <= list.clientWidth) return;

  const left = selected.offsetLeft - (list.clientWidth - selected.offsetWidth) / 2;
  list.scrollTo({ left, behavior });
};

const assignRef = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
};

export const TabsList = createComponent<TabsListProps>()({
  element: TabList,
  polymorphic: false,
  Render: (Component, { layout, className, ref, ...props }) => {
    const state = useContext(TabListStateContext);
    const selectedKey = state?.selectedKey;
    const listRef = useRef<HTMLDivElement | null>(null);
    const scrolled = useRef(false);

    const setRef = useCallback(
      (node: HTMLDivElement | null) => {
        listRef.current = node;
        assignRef(ref as Ref<HTMLDivElement> | undefined, node);
      },
      [ref],
    );

    useEffect(() => {
      const list = listRef.current;
      if (!list) return;

      const observer = new ResizeObserver(() => {
        markRows(list);
        if (!scrolled.current) scrollToSelected(list, "instant");
      });
      observer.observe(list);
      return () => observer.disconnect();
    }, []);

    useEffect(() => {
      const list = listRef.current;
      if (!list) return;

      markRows(list);
      scrollToSelected(list, scrolled.current ? "smooth" : "instant");
      if (list.scrollWidth > list.clientWidth || list.childElementCount > 0) scrolled.current = true;
    }, [selectedKey]);

    return (
      <Component
        ref={setRef}
        className={composeRenderProps(className, (value) => cx(tabs({ layout }).list, value))}
        {...props}
      />
    );
  },
});

TabsList.displayName = "Tabs.List";
