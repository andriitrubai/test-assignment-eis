"use client";

import { useState } from "react";

import type { AppNavbarDirectionData } from "../app-navbar.schema";

export const useAppNavbarViewModel = (directions: readonly AppNavbarDirectionData[]) => {
  const [selectedId, setSelectedId] = useState(directions[0]?.id ?? null);
  const direction = directions.find(({ id }) => id === selectedId) ?? directions[0] ?? null;

  return {
    directionId: direction?.id ?? null,
    items: direction?.items ?? [],
    action: direction?.action ?? null,
    selectDirection: setSelectedId,
  };
};

export type AppNavbarViewModel = ReturnType<typeof useAppNavbarViewModel>;
