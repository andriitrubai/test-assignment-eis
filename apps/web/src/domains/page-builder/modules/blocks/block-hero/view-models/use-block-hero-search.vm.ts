"use client";

import { useState } from "react";

export const useBlockHeroSearchViewModel = () => {
  const [query, setQuery] = useState("");

  return { query, setQuery, selectTopic: setQuery };
};
