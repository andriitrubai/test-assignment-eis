"use client";

import { useCallback, useEffect, useState, type Ref } from "react";
import { TabList, composeRenderProps } from "react-aria-components";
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

const selectedTab = (list: HTMLElement) => list.querySelector<HTMLElement>(":scope > [data-selected]");

const fullyVisible = (list: HTMLElement, tab: HTMLElement) => {
  const listBox = list.getBoundingClientRect();
  const tabBox = tab.getBoundingClientRect();

  return tabBox.left >= listBox.left - 1 && tabBox.right <= listBox.right + 1;
};

const scrollToSelected = (list: HTMLElement, behavior: ScrollBehavior) => {
  const selected = selectedTab(list);
  if (!selected || list.clientWidth === 0 || selected.offsetWidth === 0) return false;
  if (list.scrollWidth <= list.clientWidth || fullyVisible(list, selected)) return true;

  const left = selected.offsetLeft - (list.clientWidth - selected.offsetWidth) / 2;
  list.scrollTo({ left: Math.max(0, left), behavior });

  return behavior !== "smooth" && (selected.offsetWidth >= list.clientWidth || fullyVisible(list, selected));
};

const assignRef = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
};

export const TabsList = createComponent<TabsListProps>()({
  element: TabList,
  polymorphic: false,
  Render: (Component, { layout, className, ref, ...props }) => {
    const [list, setList] = useState<HTMLDivElement | null>(null);

    const setRef = useCallback(
      (node: HTMLDivElement | null) => {
        setList(node);
        assignRef(ref as Ref<HTMLDivElement> | undefined, node);
      },
      [ref],
    );

    useEffect(() => {
      if (!list) return;

      let aligned = false;
      let frame = 0;

      const observeTabs = () => {
        resizeObserver.disconnect();
        resizeObserver.observe(list);
        list.querySelectorAll(":scope > [role=tab]").forEach((tab) => resizeObserver.observe(tab));
      };
      const update = () => {
        markRows(list);
        if (!aligned) aligned = scrollToSelected(list, "instant");
      };
      const resizeObserver = new ResizeObserver(update);
      const mutationObserver = new MutationObserver((records) => {
        if (records.some((record) => record.type === "childList")) {
          observeTabs();
          update();
        }
        if (records.some((record) => record.type === "attributes")) {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            if (aligned) scrollToSelected(list, "smooth");
          });
        }
      });

      observeTabs();
      mutationObserver.observe(list, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["aria-selected"],
      });
      update();

      return () => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        mutationObserver.disconnect();
      };
    }, [list]);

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
