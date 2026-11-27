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

      let scrolled = false;
      let frame = 0;

      const observeTabs = () => {
        resizeObserver.disconnect();
        resizeObserver.observe(list);
        list.querySelectorAll(":scope > [role=tab]").forEach((tab) => resizeObserver.observe(tab));
      };
      const update = () => {
        markRows(list);
        if (!scrolled && list.childElementCount > 0) {
          scrollToSelected(list, "instant");
          scrolled = true;
        }
      };
      const resizeObserver = new ResizeObserver(update);
      const mutationObserver = new MutationObserver((records) => {
        if (records.some((record) => record.type === "childList")) {
          observeTabs();
          update();
        }
        if (records.some((record) => record.type === "attributes")) {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => scrollToSelected(list, "smooth"));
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
