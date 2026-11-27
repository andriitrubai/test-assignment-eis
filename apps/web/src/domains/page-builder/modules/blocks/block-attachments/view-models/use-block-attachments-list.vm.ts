"use client";

import { useEffect, useRef, useState } from "react";

export const blockAttachmentsCollapsedCount = 4;

export const useBlockAttachmentsListViewModel = (count: number) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const isCollapsible = !isExpanded && count > blockAttachmentsCollapsedCount;

  useEffect(() => {
    if (!isExpanded) {
      return;
    }

    const card = gridRef.current?.children.item(blockAttachmentsCollapsedCount);

    if (card instanceof HTMLAnchorElement) {
      card.focus();
    }
  }, [isExpanded]);

  const expand = () => {
    setIsExpanded(true);
  };

  const isHidden = (index: number) => isCollapsible && index >= blockAttachmentsCollapsedCount;

  return { gridRef, isCollapsible, isHidden, expand };
};
